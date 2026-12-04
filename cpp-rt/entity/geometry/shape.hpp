#pragma once

#include "../ray.hpp"

class shape{
public:
    virtual bool hit(const ray& r) = 0;
};