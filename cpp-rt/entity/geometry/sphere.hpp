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

    inline bool hit(const ray& r){
        vec3 oc = r.origin() - center;
        double cut_2 = pow(dot(r.direction(), oc) / r.direction().length(), 2);
        double straight_2 = oc.length_squared();
        double D_2 = straight_2 - cut_2;
        double R_2 = radius * radius;
        return D_2 <= R_2;
    }
};