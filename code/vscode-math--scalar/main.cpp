#include <iostream>
#include <cmath>

int main() {
    std::cout << std::floor(2.3) << "\n";  //  2   向下取整（向 -∞）
    std::cout << std::ceil (2.3) << "\n";  //  3   向上取整（向 +∞）
    std::cout << std::round(2.3) << "\n";  //  2   四舍五入（.5 远离 0）
}