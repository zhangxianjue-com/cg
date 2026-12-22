---
title: "标量计算"
---

> 标量是单个数值（整数、浮点数、布尔值）。
>
> 标量类型、算术运算（由 C++ 标准提供）、标量函数（由编译器自带的库 cmath 提供）。

# Markmap 知识体系

::: tree color index

- Scalar 标量计算
  - 标量类型
    - 布尔类型 bool`true / false`
    - 整数类型 int`42`
    - 小数类型 float`3.14f` & double`3.14`
  - 算术运算
    - 加法 `+`
    - 减法 `-`
    - 乘法 `*`
    - 除法 `/`
    - 取余 `%`
  - 标量函数 `<cmath> && 输入输出均是标量`
    - 三角函数
      - sinθ 正弦函数
      - cosθ 余弦函数
      - tanθ 正切函数
    - 幂与根
      - sqrt 平方根
      - pow 幂
      - abs 绝对值
    - 取整
      - floor 向下取整（向 -∞）
      - ceil 向上取整（向 +∞）
      - round 四舍五入（.5 远离 0）
- End

:::

# FAQ 常见问题

## 算术运算

1. 加法`+`运算是怎么回事？

   ::: details 查看答案

   ```c++
   #include <iostream>

   int main() {
       int a = 5;
       float b = 3.2f;
       bool c = true;

       // 加法
       std::cout << "a + a = " <<  a + a <<std::endl; // 输出: a + a = 10
       std::cout << "a + b = " <<  a + b <<std::endl; // 输出: a + b = 8.2
       std::cout << "a + c = " <<  a + c <<std::endl; // 输出: a + c = 6

       return 0;
   }
   ```

   :::

2. 减法`-`运算是怎么回事？

   ::: details 查看答案

   ```c++
   #include <iostream>

    int main() {
    int a = 5;
    float b = 3.2f;
    bool c = true;

        // 减法
        std::cout << "a - a = " <<  a - a <<std::endl; // 输出: a - a = 0
        std::cout << "a - b = " <<  a - b <<std::endl; // 输出: a - b = 1.8
        std::cout << "a - c = " <<  a - c <<std::endl; // 输出: a - c = 4

        return 0;

    }

   ```

   :::

3. 乘法`*`运算是怎么回事？

   ::: details 查看答案

   ```c++
    #include <iostream>

    int main() {
        int a = 5;
        float b = 3.2f;
        bool c = true;

        // 减法
        std::cout << "a * a = " <<  a * a <<std::endl; // 输出: a * a = 25
        std::cout << "a * b = " <<  a * b <<std::endl; // 输出: a * b = 16
        std::cout << "a * c = " <<  a * c <<std::endl; // 输出: a * c = 5

        return 0;
    }
   ```

   :::

4. 除法`*`运算是怎么回事？

   ::: details 查看答案

   ```c++

   #include <iostream>

   int main() {
       int a = 5;
       float b = 3.2f;
       bool c = true;

       // 减法
       std::cout << "a / a = " <<  a / a <<std::endl; // 输出: a / a = 1
       std::cout << "a / b = " <<  a / b <<std::endl; // 输出: a / b = 1.5625
       std::cout << "a / c = " <<  a / c <<std::endl; // 输出: a / c = 5

       return 0;
   }
   ```

   :::

5. 取余`%`运算是怎么回事？

   ::: details 查看答案

   ```c++
   #include <iostream>

       int main() {
           std::cout <<  9 % 3 << "\n";  //  0
           std::cout << -8 % 3 << "\n";  // -2

           return 0;
       }
   ```

   :::

## 标量函数

### 三角函数

1.  sinθ 正弦函数是怎么回事？

    ::: details 查看答案
    两种看法，本质是同一件事：
    1. **几何定义**（直角三角形）：sinθ = 对边 / 斜边。放进单位圆（半径 = 1，斜边 = 1），比值直接变成线段长度——**sinθ 就是圆上点的 y 坐标**。
    2. **函数图像**：横轴是角度 θ（0°~360°），纵轴是 sinθ。角度转一圈，y 坐标走 0 → 1 → 0 → −1 → 0，画出一条正弦波。

    ![sinθ：单位圆上的 y 坐标与正弦波形](/diagrams/001-theory/math/sin.svg) 3. 常见值：sin 0°=0、sin 30°=0.5、sin 45°≈0.707、sin 90°=1

    ```c++
        #include <iostream>
        #include <cmath>

        const double PI = 3.14159265358979323846;

        // 角度转弧度
        double deg2rad(double deg) {
            return deg * PI / 180.0;
        }

        int main() {
            std::cout << std::sin(deg2rad(0))  << "\n";  // 0
            std::cout << std::sin(deg2rad(30)) << "\n";  // 0.5
            std::cout << std::sin(deg2rad(45)) << "\n";  // 0.707107
            std::cout << std::sin(deg2rad(90)) << "\n";  // 1
        }
    ```

    :::

2.  cosθ 余弦函数是怎么回事？

    ::: details 查看答案
    和 sinθ 是一对，只是取的投影不同：
    1.  **几何定义**：cosθ = 邻边 / 斜边。单位圆（半径 = 1）里，**cosθ 就是圆上点的 x 坐标**——sin 看高度（y），cos 看水平偏移（x）。
    2.  **函数图像**：从峰值出发——0° 时 cos = 1，90° 时 = 0，180° 时 = −1，270° 时 = 0，360° 回到 1。

    ![cosθ：单位圆上的 x 坐标与余弦波形](/diagrams/001-theory/math/cos.svg) 3. 常见值：cos 0°=1、cos 60°=0.5、cos 90°=0

    ```c++
    #include <iostream>
    #include <cmath>

    const double PI = 3.14159265358979323846;

    // 角度转弧度
    double deg2rad(double deg) {
        return deg * PI / 180.0;
    }

    int main() {
        std::cout << std::cos(deg2rad(0))  << "\n";  // 1
        std::cout << std::cos(deg2rad(60)) << "\n";  // 0.5
        std::cout << std::cos(deg2rad(90)) << "\n";  // ≈ 6.12323e-17（数值上约等于 0）
    }
    ```

    :::

3.  tanθ 正切函数是怎么回事？

    ::: details 查看答案
    1.  **几何定义**：tanθ = 对边 / 邻边 = sinθ / cosθ。单位圆里可以这样看：过 (1, 0) 作竖直切线 x = 1，**射线与切线的交点高度就是 tanθ**（θ 超过 90° 时交点在下方，tan 为负）。
    2.  **函数图像**：从 0 出发往上冲，接近 90° 时冲向 +∞；越过 90° 后从 −∞ 回来，180° 时回到 0——**周期只有 180°（π）**，是 sin/cos 的一半。

    ![tanθ：单位圆切线定义与正切曲线](/diagrams/001-theory/math/tan.svg) 3. 常见值：tan 0°=0、tan 45°=1、tan 60°≈1.732

    ```c++
    #include <iostream>
    #include <cmath>

    const double PI = 3.14159265358979323846;

    // 角度转弧度
    double deg2rad(double deg) {
        return deg * PI / 180.0;
    }

    int main() {
        std::cout << std::tan(deg2rad(0))  << "\n";  // 0
        std::cout << std::tan(deg2rad(45)) << "\n";  // 1
        std::cout << std::tan(deg2rad(60)) << "\n";  // 1.73205
    }
    ```

    :::

### 幂与根

1.  sqrt 平方根是怎么回事？

    ::: details 查看答案

    ```c++
    #include <iostream>
    #include <cmath>
    int main() {
        std::cout << std::sqrt(9.0)  << "\n";  // 3
        std::cout << std::sqrt(2.0)  << "\n";  // 1.41421
        std::cout << std::sqrt(0.0)  << "\n";  // 0
    }
    ```

    :::

2.  pow 幂是怎么回事？

    ::: details 查看答案

    ```c++
    #include <iostream>
    #include <cmath>
    int main() {
        std::cout << std::pow(2.0, 10.0) << "\n";  // 1024
        std::cout << std::pow(2.0, 0.5)  << "\n";  // 1.41421
        std::cout << std::pow(9.0, 0.5)  << "\n";  // 3
        std::cout << std::pow(2.0, -1.0) << "\n";  // 0.5
    }
    ```

    :::

3.  abs 绝对值是怎么回事？

    ::: details 查看答案

    ```c++
    #include <iostream>
    #include <cmath>
    int main() {
        std::cout << std::abs(-5)      << "\n";  // 5    （int 版）
        std::cout << std::abs(-5.5)    << "\n";  // 5.5  （double 版）
        std::cout << std::abs(-5.5f)   << "\n";  // 5.5  （float 版）
    }
    ```

    :::

### 取整

1. floor 是怎么回事？

   ::: details 查看答案

   ```c++
   #include <iostream>
   #include <cmath>

   int main() {
       std::cout << std::floor(2.3) << "\n";  //  2
   }
   ```

   :::

2. ceil 是怎么回事？

   ::: details 查看答案

   ```c++
   #include <iostream>
   #include <cmath>

   int main() {
       std::cout << std::ceil (2.3) << "\n";  //  3   向上取整（向 +∞）
   }
   ```

   :::

3. round 是怎么回事？

   ::: details 查看答案

   ```c++
   #include <iostream>
   #include <cmath>

   int main() {
       std::cout << std::round(2.3) << "\n";  //  2   四舍五入（.5 远离 0）
   }
   ```

   :::
