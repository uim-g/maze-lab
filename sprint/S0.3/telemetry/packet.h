#pragma once
#include <stdint.h>
// ESP32-S3 little-endian. Sequence increments once per stream frame.
struct __attribute__((packed)) MazeFrame {
 uint32_t ms;
 uint16_t seq;
 uint8_t ir_mask, state;
 int16_t left_rpm10,right_rpm10,gyro_dps10;
 uint16_t battery_mV;
 int8_t left_pct,right_pct;
 uint16_t flags;
};
static_assert(sizeof(MazeFrame)==20,"wire size");
