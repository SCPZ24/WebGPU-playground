#pragma once

#include "./vec3.hpp"
#include "./interval.hpp"

using color = vec3;   // RGB color;


void write_color(std::ostream &out, color pixel_color) {
    double r = pixel_color.x();
    double g = pixel_color.y();
    double b = pixel_color.z();

    static const interval intensity(0.000, 0.999);
    
    int rbyte = int(256 * intensity.clamp(r));
    int gbyte = int(256 * intensity.clamp(g));
    int bbyte = int(256 * intensity.clamp(b));

    out << rbyte << ' ' << gbyte << ' ' << bbyte << '\n';
}