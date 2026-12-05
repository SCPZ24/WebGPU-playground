#pragma once

#include <limits>


class interval{
public:
    double min;
    double max;

    interval(): min(std::numeric_limits<double>::infinity()), max(-std::numeric_limits<double>::infinity()){}
    interval(double min, double max): min(min), max(max){}

    double size() const{
        return max - min;
    }
    bool contains(double value) const{
        return value >= min && value <= max;
    }
    bool surrounds(double value) const{
        return min < value && max > value;
    }

    double clamp(double value) const{
        if(value < min){
            return min;
        }else if(value > max){
            return max;
        }else{
            return value;
        }
    }

    static const interval empty, universe;
};

inline const interval interval::empty = interval(std::numeric_limits<double>::infinity(), -std::numeric_limits<double>::infinity());
inline const interval interval::universe = interval(-std::numeric_limits<double>::infinity(), std::numeric_limits<double>::infinity());