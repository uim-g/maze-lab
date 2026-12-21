"""3MF Core 1.2.3 packaging with optional PBR metallic display properties."""
from dataclasses import dataclass
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZIP_DEFLATED, ZipFile

import numpy as np

from .finish import METALS
from .mesh_builder import IDENTITY, Mesh

CORE = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02"
MATERIAL = "http://schemas.microsoft.com/3dmanufacturing/material/2015/02"
CONTENT = "http://schemas.openxmlformats.org/package/2006/content-types"
REL = "http://schemas.openxmlformats.org/package/2006/relationships"
MODEL_TYPE = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml"
MODEL_REL = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"
MODEL_PATH = "3D/3dmodel.model"

ET.register_namespace("", CORE)
ET.register_namespace("m", MATERIAL)


def tag(name, namespace=CORE):
    return f"{{{namespace}}}{name}"


def decimal(value):
    return f"{value:.8f}".rstrip("0").rstrip(".") if abs(value) >= 0.000000005 else "0"


def transform(rotation=IDENTITY, offset=(0, 0, 0)):
    """Compose a 3MF 4-row/3-column affine matrix for row-vector multiplication."""
    matrix = np.vstack((rotation, offset))
    if not np.isfinite(matrix).all() or np.linalg.det(matrix[:3]) <= 1e-10:
        raise ValueError("Expected a finite, orientation-preserving affine transform")
    return " ".join(decimal(x) for x in matrix.flat)


@dataclass(frozen=True)
class Object:
    name: str
    meshes: tuple[Mesh, ...] = ()
    children: tuple = ()


@dataclass(frozen=True)
class Instance:
    object: Object
    matrix: str = transform()


def group(name, meshes):
    return Object(name, children=tuple(Instance(Object(mesh.name, meshes=(mesh,))) for mesh in meshes))


def plain_xml(root):
    return ET.tostring(root, encoding="utf-8", xml_declaration=True)


def write(path, root, build_transform=None):
    objects = {}
    palette = {}

    def collect(obj):
        if id(obj) in objects:
            return
        if bool(obj.meshes) == bool(obj.children):
            raise ValueError(f"{obj.name}: expected exactly one mesh or a collection of components")
        for inst in obj.children:
            collect(inst.object)
        for mesh in obj.meshes:
            palette.setdefault(mesh.color, len(palette))
        objects[id(obj)] = (len(objects) + 3, obj)

    collect(root)
    model = ET.Element(tag("model"), {"unit": "millimeter", "{http://www.w3.org/XML/1998/namespace}lang": "en-US"})
    ET.SubElement(model, tag("metadata"), name="Title").text = root.name
    resources = ET.SubElement(model, tag("resources"))
    display = ET.SubElement(resources, tag("pbmetallicdisplayproperties", MATERIAL), id="2")
    materials = ET.SubElement(resources, tag("basematerials"), {"id": "1", tag("displaypropertiesid", MATERIAL): "2"})
    for color in palette:
        name, metal, rough = METALS.get(color, (f"Finish {color}", 0.0, 0.62))
        ET.SubElement(display, tag("pbmetallic", MATERIAL), name=name,
                      metallicness=decimal(metal), roughness=decimal(rough))
        ET.SubElement(materials, tag("base"), name=name, displaycolor=color.upper())
    for object_id, obj in objects.values():
        attrib = {"id": str(object_id), "name": obj.name, "type": "model"}
        if obj.meshes:
            attrib.update(pid="1", pindex=str(palette[obj.meshes[0].color]))
        entry = ET.SubElement(resources, tag("object"), attrib)
        if obj.children:
            components = ET.SubElement(entry, tag("components"))
            for child in obj.children:
                child_id = objects[id(child.object)][0]
                ET.SubElement(components, tag("component"), objectid=str(child_id), transform=child.matrix)
            continue
        mesh_el = ET.SubElement(entry, tag("mesh"))
        points = ET.SubElement(mesh_el, tag("vertices"))
        faces = ET.SubElement(mesh_el, tag("triangles"))
        start = 0
        for mesh in obj.meshes:
            if not np.isfinite(mesh.vertices).all():
                raise ValueError(f"{mesh.name}: non-finite vertex")
            color = str(palette[mesh.color])
            for x, y, z in mesh.vertices:
                ET.SubElement(points, tag("vertex"), x=decimal(x), y=decimal(y), z=decimal(z))
            for a, b, c in mesh.faces + start:
                ET.SubElement(faces, tag("triangle"), v1=str(a), v2=str(b), v3=str(c),
                              pid="1", p1=color, p2=color, p3=color)
            start += len(mesh.vertices)
    build = ET.SubElement(model, tag("build"))
    ET.SubElement(build, tag("item"), objectid=str(objects[id(root)][0]), transform=build_transform or transform())

    content = ET.Element("Types", xmlns=CONTENT)
    ET.SubElement(content, "Default", Extension="rels",
                  ContentType="application/vnd.openxmlformats-package.relationships+xml")
    ET.SubElement(content, "Override", PartName="/" + MODEL_PATH, ContentType=MODEL_TYPE)
    relations = ET.Element("Relationships", xmlns=REL)
    ET.SubElement(relations, "Relationship", Id="rel0", Type=MODEL_REL, Target="/" + MODEL_PATH)
    path = Path(path)
    temporary = path.with_suffix(".3mf.tmp")
    try:
        with ZipFile(temporary, "w", compression=ZIP_DEFLATED, compresslevel=6) as archive:
            archive.writestr("[Content_Types].xml", plain_xml(content))
            archive.writestr("_rels/.rels", plain_xml(relations))
            archive.writestr(MODEL_PATH, plain_xml(model))
        temporary.replace(path)
    finally:
        temporary.unlink(missing_ok=True)
