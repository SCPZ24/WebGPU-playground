#pragma once

#include <optional>

#include "../ray.hpp"
#include "../interval.hpp"


struct hit_record{
    point3 p;
    vec3 normal;
    double t;
    bool front_face;

    void set_face_normal(const ray& r, const vec3& outward_normal){
        front_face = dot(r.direction(), outward_normal) < 0;
        normal = front_face ? outward_normal : -outward_normal;
    }
};


class shape{
public:
    virtual std::optional<double> hit(const ray& r) = 0;

    virtual std::optional<hit_record> hit(const ray& r, interval ray_interval) = 0;
    
    virtual vec3 unit_normal(const point3& p) const = 0;
};