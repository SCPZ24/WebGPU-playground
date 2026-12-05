#pragma once

#include "../geometry/shape.hpp"
#include "../color.hpp"

class material{
public:
    virtual ~material() = default;

    virtual bool scatter(const ray& r_in, const hit_record& rec, color& attenuation, ray& scattered) const{
        return false;
    }
};