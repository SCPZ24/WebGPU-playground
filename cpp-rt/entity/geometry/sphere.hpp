#pragma once

#include "shape.hpp"
#include "../vec3.hpp"


class sphere: public shape{
private:
    point3 center;
    double radius;

public:
    sphere() {}
    sphere(const point3& c, double r): center(c), radius(r) {}
    sphere(double c0, double c1, double c2, double r): center(c0, c1, c2), radius(r) {}
    const point3& get_center() const{ return center; }


    inline std::optional<double> hit(const ray& r){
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

    inline std::optional<hit_record> hit(const ray& r, double t_min, double t_max){
        vec3 oc = center - r.origin();
        double a = r.direction().length_squared();
        double h = dot(r.direction(), oc);
        double c = oc.length_squared() - radius*radius;
        double discriminant = h*h - a*c;

        if(discriminant < 0){
            return std::nullopt;
        }else{
            double root = (h - std::sqrt(discriminant)) / a;
            if(root < t_min || root > t_max){
                return std::nullopt;
            }
            hit_record rec;
            rec.t = root;
            rec.p = r.at(rec.t);
            rec.normal = unit_normal(rec.p);
            rec.set_face_normal(r, rec.normal);
            return rec;
        }
    }

    vec3 unit_normal(const point3& p) const{
        return (p - center) / radius;
    }
};