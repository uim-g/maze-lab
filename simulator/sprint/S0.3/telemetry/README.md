[中文版](README_CN.md)

# telemetry · BLE telemetry prototype

The packet layout is in [packet.h](packet.h). With compatible peripheral firmware and Python bleak installed, run `python3 receive.py DEVICE_UUID run001.csv` from this folder. Use a new filename for each run. Check sequence gaps before comparing wheel speeds. The receiver has no accompanying flashable ESP32 firmware here.
