#pragma once

#include <optional>
#include <memory>

#include "../ray.hpp"
#include "../interval.hpp"


class material;

struct hit_record{
    point3 p;
    vec3 normal;
    std::shared_ptr<material> material_ptr;
    double t;
    bool front_face;

    void set_face_normal(const ray& r, const vec3& outward_normal){
        front_face = dot(r.direction(), outward_normal) < 0;
        normal = front_face ? outward_normal : -outward_normal;
    }
};


class shape{
protected:
    std::shared_ptr<material> material_ptr;
public:
    shape() = default;
    shape(const std::shared_ptr<material>& _material): material_ptr(_material){}
    virtual ~shape() = default;

    virtual std::optional<double> hit(const ray& r) = 0;

    virtual std::optional<hit_record> hit(const ray& r, interval ray_interval) = 0;
    
    virtual vec3 unit_normal(const point3& p) const = 0;
};