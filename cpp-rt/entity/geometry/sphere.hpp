#pragma once

#include "shape.hpp"
#include "../vec3.hpp"


class material;


class sphere: public shape{
private:
    point3 center;
    double radius;

public:
    sphere() {}

    sphere(const point3& c, double r, const std::shared_ptr<material>& _material): shape(_material), center(c), radius(r){}
    sphere(double c0, double c1, double c2, double r, const std::shared_ptr<material>& _material): shape(_material), center(c0, c1, c2), radius(r){}
    const point3& get_center() const{ return center; }


    inline std::optional<double> hit(const ray& r) override{
        vec3 oc = center - r.origin();
        double a = r.direction().length_squared();
        double h = dot(r.direction(), oc);
        double c = oc.length_squared() - radius*radius;
        double discriminant = h*h - a*c;

        if(discriminant < 0){
            return std::nullopt;
        }else{
            return (h - std::sqrt(discriminant)) / a;
        }
    }

    inline std::optional<hit_record> hit(const ray& r, interval ray_interval) override{
        vec3 oc = center - r.origin();
        double a = r.direction().length_squared();
        double h = dot(r.direction(), oc);
        double c = oc.length_squared() - radius*radius;
        double discriminant = h*h - a*c;

        if(discriminant < 0){
            return std::nullopt;
        }else{
            double root = (h - std::sqrt(discriminant)) / a;
            if(!ray_interval.contains(root)){
                return std::nullopt;
            }
            hit_record rec;
            rec.t = root;
            rec.p = r.at(rec.t);
            rec.normal = unit_normal(rec.p);
            rec.set_face_normal(r, rec.normal);
            rec.material_ptr = material_ptr;
            return rec;
        }
    }

    vec3 unit_normal(const point3& p) const override{
        return (p - center) / radius;
    }
};