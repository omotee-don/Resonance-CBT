// 1. YOUR COMPREHENSIVE QUESTION DATA BANK WITH DIAGRAM SUPPORT
const questionBank = {
Math:[
{ 
    question: "WAEC Maths: If log 2 = 0.3010 and log 3 = 0.4771, evaluate log 1.2 without mathematical tables.", 
    options: ["A. 0.0791", "B. 0.7918", "C. 0.4321", "D. 0.8432"], 
    answer: "A. 0.0791" 
},{
    question: "WAEC Maths: A binary operation * on the set of real numbers is defined by a * b = a + b - 2ab. Find the inverse of 3 under this operation, given that the identity element is 0.",
    options: [
      "A. 3/5",
      "B. -3/5",
      "C. 3/7",
      "D. -3/7"
    ],
    answer: "A. 3/5"
  },
  {
    question: "WAEC Maths: Find the derivative of the function y = (2x - 3) / (x² + 1) with respect to x using the quotient rule.",
    options: [
      "A. (-2x² + 6x + 2) / (x² + 1)²",
      "B. (-2x² + 6x - 2) / (x² + 1)²",
      "C. (2x² - 6x + 2) / (x² + 1)²",
      "D. (2x² + 6x - 2) / (x² + 1)²"
    ],
    answer: "A. (-2x² + 6x + 2) / (x² + 1)2"
  },
  {
    question: "WAEC Maths: Evaluate the definite integral of (3x² - 4x + 1) dx from x = 1 to x = 3.",
    options: [
      "A. 14",
      "B. 12",
      "C. 16",
      "D. 20"
    ],
    answer: "A. 14"
  },
  {
    question: "WAEC Maths: If log₂ (x² - x) = 1, find the possible real values of the variable x.",
    options: [
      "A. x = 2 or x = -1",
      "B. x = -2 or x = 1",
      "C. x = 2 or x = 1",
      "D. x = -2 or x = -1"
    ],
    answer: "A. x = 2 or x = -1"
  },
  {
    question: "WAEC Maths: Find the acute angle between the straight lines with equations y = 3x + 5 and 2x + y = 4 to the nearest degree.",
    options: [
      "A. 45°",
      "B. 60°",
      "C. 30°",
      "D. 75°"
    ],
    answer: "A. 45°"
  },
  {
    question: "WAEC Maths: Find the coordinates of the local minimum turning point on the cubic curve y = x³ - 3x² - 9x + 7.",
    options: [
      "A. (3, -20)",
      "B. (-1, 12)",
      "C. (3, -12)",
      "D. (-1, -20)"
    ],
    answer: "A. (3, -20)"
  },
  {
    question: "WAEC Maths: The 2nd term of a Geometric Progression (G.P.) is -6 and the 5th term is 48. Calculate the sum of the first 6 terms of the progression.",
    options: [
      "A. -63",
      "B. 63",
      "C. -31",
      "D. 31"
    ],
    answer: "A. -63"
  },
  {
    question: "WAEC Maths: Resolve the rational algebraic fraction (7x - 4) / (x² - x - 2) into standard partial fractions.",
    options: [
      "A. 3/(x - 2) + 4/(x + 1)",
      "B. 4/(x - 2) + 3/(x + 1)",
      "C. 5/(x - 2) + 2/(x + 1)",
      "D. 2/(x - 2) + 5/(x + 1)"
    ],
    answer: "A. 3/(x - 2) + 4/(x + 1)"
  },
  {
    question: "WAEC Maths: Find the equation of the normal line to the circle x² + y² - 4x - 6y - 12 = 0 at the point (5, 7).",
    options: [
      "A. 4x - 3y + 1 = 0",
      "B. 3x - 4y + 13 = 0",
      "C. 4x + 3y - 41 = 0",
      "D. 3x + 4y - 43 = 0"
    ],
    answer: "A. 4x - 3y + 1 = 0"
  },
  {
    question: "WAEC Maths: A continuous random variable X has a probability density function defined by f(x) = k(2x + 1) for 0 ≤ x ≤ 2. Find the value of the constant k.",
    options: [
      "A. 1/6",
      "B. 1/4",
      "C. 1/3",
      "D. 1/8"
    ],
    answer: "A. 1/6"
  },
  {
    question: "WAEC Maths: Calculate the perpendicular shortest distance from the coordinate point (4, -3) to the straight line 3x - 4y + 1 = 0.",
    options: [
      "A. 5 units",
      "B. 4 units",
      "C. 3 units",
      "D. 6 units"
    ],
    answer: "A. 5 units"
  },
  {
    question: "WAEC Maths: In a survey of 50 farmers, 30 grow maize, 25 grow cassava, and 10 grow both. Find the probability that a farmer selected at random grows neither of the two crops.",
    options: [
      "A. 1/10",
      "B. 1/5",
      "C. 3/10",
      "D. 7/10"
    ],
    answer: "A. 1/10"
  },
  {
    question: "WAEC Maths: If the quadratic equation 4x² + (k - 2)x + 9 = 0 has identical equal roots, find the possible real values of the scalar k.",
    options: [
      "A. 14 or -10",
      "B. -14 or 10",
      "C. 12 or -12",
      "D. 16 or -8"
    ],
    answer: "A. 14 or -10"
  },
  {
    question: "WAEC Maths: Calculate the analytical value of the limit as x approaches 3 of the expression (x² - 9) / (√(x + 1) - 2).",
    options: [
      "A. 24",
      "B. 12",
      "C. 6",
      "D. 18"
    ],
    answer: "A. 24"
  },
  {
    question: "WAEC Maths: Find the numeric coefficient of the x⁴ term inside the binomial expansion of (x - 2)⁶.",
    options: [
      "A. 60",
      "B. -60",
      "C. 240",
      "D. -240"
    ],
    answer: "A. 60"
  },
  {
    question: "WAEC Maths: Determine the total number of distinct arrangements of the letters in the word 'PARALLEL'.",
    options: [
      "A. 3,360",
      "B. 6,720",
      "C. 40,320",
      "D. 5,040"
    ],
    answer: "A. 3,360"
  },
  {
    question: "WAEC Maths: Find the inverse of the 2x2 matrix structure M = [[4, 7], [1, 2]].",
    options: [
      "A. [[2, -7], [-1, 4]]",
      "B. [[-2, 7], [1, -4]]",
      "C. [[4, -1], [-7, 2]]",
      "D. [[2, 7], [1, 4]]",
    ],
    answer: "A. [[2, -7], [-1, 4]]"
  },
  {
    question: "WAEC Maths: If vector U = 3i + yj and vector V = 4i - 2j are perpendicular structural paths, evaluate the scalar value of y.",
    options: [
      "A. 6",
      "B. -6",
      "C. 3",
      "D. -3"
    ],
    answer: "A. 6"
  },
  {
    question: "WAEC Maths: A moving object's displacement s meters at time t seconds follows s = 2t³ - 15t² + 24t + 4. Find its acceleration at the instant when the velocity becomes zero for the second time.",
    options: [
      "A. 18 m/s²",
      "B. -18 m/s²",
      "C. 6 m/s²",
      "D. 12 m/s²"
    ],
    answer: "A. 18 m/s²"
  },
  {
    question: "WAEC Maths: Simplify completely the structural trigonometric identity: (sec x - cos x) / tan x.",
    options: [
      "A. sin x",
      "B. cos x",
      "C. sec x",
      "D. cot x"
    ],
    answer: "A. sin x"
  },
  {
    question: "WAEC Maths: Solve the trigonometric wave equation 2sin²x - 3cosx = 0 for values of x in the absolute domain 0° ≤ x ≤ 180°.",
    options: [
      "A. 60°",
      "B. 30°",
      "C. 45°",
      "D. 120°"
    ],
    answer: "A. 60°"
  },
  {
    question: "WAEC Maths: Calculate the sample variance of the following numerical data score values: 3, 6, 7, 9, 10.",
    options: [
      "A. 7.5",
      "B. 6.0",
      "C. 2.74",
      "D. 5.6"
    ],
    answer: "A. 7.5"
  },
  {
    question: "WAEC Maths: Express the structural complex number configuration z = -√3 - i in its polar coordinate map tracking form.",
    options: [
      "A. 2(cos 210° + i sin 210°)",
      "B. 2(cos 150° + i sin 150°)",
      "C. 2(cos 330° + i sin 330°)",
      "D. 4(cos 210° + i sin 210°)"
    ],
    answer: "A. 2(cos 210° + i sin 210°)"
  },
  {
    question: "WAEC Maths: Find the equation of the straight line which passes through the point (1, -2) and is parallel to the line passing through (2, 5) and (4, 11).",
    options: [
      "A. y = 3x - 5",
      "B. y = 3x + 1",
      "C. y = 2x - 4",
      "D. y = 2x + 0"
    ],
    answer: "A. y = 3x - 5"
  },
  {
    question: "WAEC Maths: The variance of a binomial probability distribution with independent trials n = 120 and success probability p = 0.20 is equal to:",
    options: [
      "A. 19.2",
      "B. 24.0",
      "C. 96.0",
      "D. 4.38"
    ],
    answer: "A. 19.2"
  }, {
    question: "WAEC Maths: A binary operation ∘ on the set of real numbers is defined by x ∘ y = x + y - xy/4. Find the identity element under this operation.",
    options: [
      "A. 0",
      "B. 4",
      "C. 1",
      "D. 2"
    ],
    answer: "A. 0"
  },
  {
    question: "WAEC Maths: Differentiate the exponential function y = e^(2x) cos(3x) with respect to x using the product rule.",
    options: [
      "A. e^(2x) [2 cos(3x) - 3 sin(3x)]",
      "B. e^(2x) [2 cos(3x) + 3 sin(3x)]",
      "C. e^(2x) [3 cos(3x) - 2 sin(3x)]",
      "D. 2e^(2x) cos(3x) - 3 sin(3x)"
    ],
    answer: "A. e^(2x) [2 cos(3x) - 3 sin(3x)]"
  },
  {
    question: "WAEC Maths: Calculate the area bounded by the curve y = x³ - 3x² and the x-axis from boundary limits x = 0 to x = 3.",
    options: [
      "A. 6.75 sq units",
      "B. 5.25 sq units",
      "C. 9.00 sq units",
      "D. 4.50 sq units"
    ],
    answer: "A. 6.75 sq units"
  },
  {
    question: "WAEC Maths: Find the positive value of p if the determinant of the 3x3 matrix row [[p, 1, 0], [2, p, 3], [1, 0, 1]] is equal to 4.",
    options: [
      "A. p = 3",
      "B. p = 2",
      "C. p = 1",
      "D. p = 4"
    ],
    answer: "A. p = 3"
  },
  {
    question: "WAEC Maths: Find the coordinate center and radius of the circle defined analytically by the equation 2x² + 2y² - 12x + 16y - 6 = 0.",
    options: [
      "A. Center (3, -4), Radius = √28",
      "B. Center (-3, 4), Radius = √28",
      "C. Center (3, -4), Radius = 5",
      "D. Center (-6, 8), Radius = 6"
    ],
    answer: "A. Center (3, -4), Radius = √28"
  },
  {
    question: "WAEC Maths: Solve for x in the logarithmic equation log₂ (x + 3) + log₂ (x - 3) = log₂ (5x - 5).",
    options: [
      "A. x = 4",
      "B. x = -1",
      "C. x = 4 or x = -1",
      "D. x = 5"
    ],
    answer: "A. x = 4"
  },
  {
    question: "WAEC Maths: If the position vectors of points P and Q are 5i - j and i + 7j respectively, find the position vector of the point M which divides PQ externally in the ratio 3:1.",
    options: [
      "A. -i + 11j",
      "B. i - 11j",
      "C. 2i + 5j",
      "D. -2i + 11j"
    ],
    answer: "A. -i + 11j"
  },
  {
    question: "WAEC Maths: A tracking particle moves along a curve such that its vertical path coordinate velocity is modeled by dy/dx = 6x² - 4x. If the curve passes through the coordinate origin (0,0), find its equation.",
    options: [
      "A. y = 2x³ - 2x²",
      "B. y = 3x³ - 2x²",
      "C. y = 2x³ - 4x²",
      "D. y = 6x³ - 2x²"
    ],
    answer: "A. y = 2x³ - 2x²"
  },
  {
    question: "WAEC Maths: Find the complete solution range for the linear fractional absolute value inequality |(3 - 2x) / 4| > 1.",
    options: [
      "A. x < -0.5 or x > 3.5",
      "B. -0.5 < x < 3.5",
      "C. x < -3.5 or x > 0.5",
      "D. -3.5 < x < 0.5"
    ],
    answer: "A. x < -0.5 or x > 3.5"
  },
  {
    question: "WAEC Maths: Evaluate the limit as x approaches 2 of the rational expression (x³ - 2x² - x + 2) / (x² - 4).",
    options: [
      "A. 0.75",
      "B. 1.25",
      "C. 0.00",
      "D. Infinity"
    ],
    answer: "A. 0.75"
  },
  {
    question: "WAEC Maths: Find the term independent of x inside the binomial algebraic expansion of (2x - 1/(4x))⁸.",
    options: [
      "A. 35/8",
      "B. 35/4",
      "C. 70",
      "D. 35"
    ],
    answer: "A. 35/8"
  },
  {
    question: "WAEC Maths: The 3rd term of an Arithmetic Progression (A.P.) is 10 and the 8th term is 25. Calculate the sum of the first 20 terms of this progression.",
    options: [
      "A. 650",
      "B. 620",
      "C. 700",
      "D. 1300"
    ],
    answer: "A. 650"
  },
  {
    question: "WAEC Maths: Calculate the shortest distance from the coordinate boundary coordinates (1, 4) to the straight line line path 5x - 12y - 2 = 0.",
    options: [
      "A. 3.46 units",
      "B. 3.00 units",
      "C. 3.38 units",
      "D. 4.00 units"
    ],
    answer: "A. 3.46 units"
  },
  {
    question: "WAEC Maths: A bag contains 5 red marbles, 4 blue marbles, and 3 white marbles. If three marbles are chosen at random one after another without replacement, find the probability that all three chosen are of different colors.",
    options: [
      "A. 3/11",
      "B. 1/22",
      "C. 6/11",
      "D. 5/33"
    ],
    answer: "A. 3/11"
  },
  {
    question: "WAEC Maths: A particle moves along a straight baseline path according to the displacement equation s = t³ - 9t² + 24t. Find its velocity when the acceleration is zero.",
    options: [
      "A. -3 m/s",
      "B. 3 m/s",
      "C. 0 m/s",
      "D. -6 m/s"
    ],
    answer: "A. -3 m/s"
  },
  {
    question: "WAEC Maths: Resolve the rational algebraic fraction (5x - 7) / (x² - 2x - 3) into its composite partial fractions layout structure.",
    options: [
      "A. 2/(x - 3) + 3/(x + 1)",
      "B. 3/(x - 3) + 2/(x + 1)",
      "C. 4/(x - 3) + 1/(x + 1)",
      "D. 1/(x - 3) + 4/(x + 1)"
    ],
    answer: "A. 2/(x - 3) + 3/(x + 1)"
  },
  {
    question: "WAEC Maths: Find the non-zero value of scalar variable m for which the matrix product row [[m, 2], [3, 4]] has a determinant of 10.",
    options: [
      "A. 4",
      "B. -4",
      "C. 1",
      "D. 2"
    ],
    answer: "A. 4"
  },
  {
    question: "WAEC Maths: A random variable X follows a normal distribution layout model with mean μ = 50 and standard deviation σ = 5. Find the standard z-score corresponding to X = 42.5.",
    options: [
      "A. -1.60",
      "B. 1.60",
      "C. -1.50",
      "D. -0.80"
    ],
    answer: "A. -1.60"
  },
  {
    question: "WAEC Maths: Calculate the variance of the following list of raw grouped frequency distribution tracking test parameters: 10, 13, 15, 16, 16.",
    options: [
      "A. 5.2",
      "B. 2.28",
      "C. 4.8",
      "D. 6.0"
    ],
    answer: "A. 5.2"
  },
  {
    question: "WAEC Maths: Find the coordinate location of the focus of the structural parabola axis line curve expressed by y² + 8x - 6y + 4 = 0.",
    options: [
      "A. (-1.375, 3)",
      "B. (-0.625, 3)",
      "C. (0.625, -3)",
      "D. (-2.625, 3)"
    ],
    answer: "A. (-1.375, 3)"
  },
  {
    question: "WAEC Maths: Out of a panel of 7 men and 5 women, a delegation committee of 4 people is to be selected. In how many unique ways can this be configured if it must contain exactly 2 men and 2 women?",
    options: [
      "A. 210",
      "B. 495",
      "C. 105",
      "D. 120"
    ],
    answer: "A. 210"
  },
  {
    question: "WAEC Maths: If the tracking line vector paths A = mi + 3j - 2k and vector B = 2i - mj + 4k are perpendicular, find the real scalar value of variable m.",
    options: [
      "A. -8",
      "B. 8",
      "C. -4",
      "D. 4"
    ],
    answer: "A. -8"
  },
  {
    question: "WAEC Maths: Express the rational structural complex analytical value parameter z = (2 + i) / (1 - 2i) completely in its standard Cartesian blueprint form x + iy.",
    options: [
      "A. i",
      "B. -i",
      "C. 1",
      "D. 1 + i"
    ],
    answer: "A. i"
  },
  {
    question: "WAEC Maths: Calculate the exact slope value coordinate of the tangent line to the curve tracking graph y = 2x³ - 5x² + 3 at the point where x = 2.",
    options: [
      "A. 4",
      "B. 14",
      "C. 2",
      "D. 12"
    ],
    answer: "A. 4"
  },
  {
    question: "WAEC Maths: Solve the trigonometric wave identity equation 2cos²x + cosx - 1 = 0 for all true matching values of x in the domain 0° ≤ x ≤ 180°.",
    options: [
      "A. 60° or 180°",
      "B. 30° or 120°",
      "C. 60° or 120°",
      "D. 45° or 180°"
    ],
    answer: "A. 60° or 180°"
  }, {
    question: "WAEC Maths: Find the derivative of the function y = x² ln(2x) with respect to x using the product rule.",
    options: [
      "A. x(2 ln(2x) + 1)",
      "B. x(ln(2x) + 1)",
      "C. 2x ln(2x) + 2",
      "D. x(2 ln(2x) + 2)"
    ],
    answer: "A. x(2 ln(2x) + 1)"
  },
  {
    question: "WAEC Maths: Evaluate the definite integral of (3e^(3x) + 2x) dx evaluated from the lower boundary x = 0 to the upper boundary x = 1.",
    options: [
      "A. e³",
      "B. e³ - 1",
      "C. e³ + 1",
      "D. 3e³ - 2"
    ],
    answer: "A. e³"
  },
  {
    question: "WAEC Maths: Calculate the absolute value of the total area enclosed between the cubic curve y = x³ - 4x and the horizontal axis line y = 0 from x = 0 to x = 2.",
    options: [
      "A. 4 sq units",
      "B. 2 sq units",
      "C. 8 sq units",
      "D. 16 sq units"
    ],
    answer: "A. 4 sq units"
  },
  {
    question: "WAEC Maths: Find the coordinates of the turning point on the curve y = 4x + 1/x for the domain x > 0, and state whether it is a maximum or minimum.",
    options: [
      "A. (0.5, 4), Minimum point",
      "B. (0.5, 4), Maximum point",
      "C. (2, 8.5), Minimum point",
      "D. (0.5, 2.5), Minimum point"
    ],
    answer: "A. (0.5, 4), Minimum point"
  },
  {
    question: "WAEC Maths: Evaluate the limit as x approaches 0 of the transcendental rational expression (e^(4x) - 1) / sin(2x).",
    options: [
      "A. 2",
      "B. 4",
      "C. 1",
      "D. 0"
    ],
    answer: "A. 2"
  },
  {
    question: "WAEC Maths: Find the exact slope value of the normal line to the curve y = 2x³ - 5x² + 4x - 1 at the coordinate point where x = 1.",
    options: [
      "A. -1",
      "B. 1",
      "C. -0.20",
      "D. 0.20"
    ],
    answer: "A. -1"
  },
  {
    question: "WAEC Maths: Differentiate the composite trigonometric function y = cos³(2x) with respect to x using the chain rule.",
    options: [
      "A. -6 cos²(2x) sin(2x)",
      "B. -3 cos²(2x) sin(2x)",
      "C. 6 cos²(2x) sin(2x)",
      "D. -6 cos²(2x)"
    ],
    answer: "A. -6 cos²(2x) sin(2x)"
  },
  {
    question: "WAEC Maths: Find the indefinite integral of (2x + 3) / (x² + 3x + 5) dx where C represents the arbitrary constant of integration.",
    options: [
      "A. ln|x² + 3x + 5| + C",
      "B. 1/(x² + 3x + 5) + C",
      "C. 2 ln|x² + 3x + 5| + C",
      "D. ln|2x + 3| + C"
    ],
    answer: "A. ln|x² + 3x + 5| + C"
  },
  {
    question: "WAEC Maths: An open rectangular water tank with a square base is to be constructed out of steel sheets to hold a volume of 32 m³. Find the base side length that minimizes the surface area.",
    options: [
      "A. 4 meters",
      "B. 2 meters",
      "C. 8 meters",
      "D. 6 meters"
    ],
    answer: "A. 4 meters"
  },
  {
    question: "WAEC Maths: Calculate the value of the limit as x approaches 2 of the rational function fraction (x³ - 8) / (x² - x - 2).",
    options: [
      "A. 4",
      "B. 2",
      "C. 0",
      "D. Infinity"
    ],
    answer: "A. 4"
  },
  {
    question: "WAEC Maths: Find the coordinates of the point of inflection on the cubic tracking graph curve modeled by y = x³ - 6x² + 12x - 5.",
    options: [
      "A. (2, 3)",
      "B. (2, -5)",
      "C. (1, 2)",
      "D. (0, -5)"
    ],
    answer: "A. (2, 3)"
  },
  {
    question: "WAEC Maths: Evaluate the definite integral of (1 / √(2x + 1)) dx evaluated across the interval from boundary x = 0 to x = 4.",
    options: [
      "A. 2",
      "B. 4",
      "C. 1",
      "D. 3"
    ],
    answer: "A. 2"
  },
  {
    question: "WAEC Maths: If the displacement s meters of a model rocket launched from a structural pad is s = 40t - 5t² at time t seconds, calculate its velocity at the exact instant it hits the ground.",
    options: [
      "A. -40 m/s",
      "B. 0 m/s",
      "C. 40 m/s",
      "D. -20 m/s"
    ],
    answer: "A. -40 m/s"
  },
  {
    question: "WAEC Maths: Evaluate the indefinite integral of sin(3x) cos(3x) dx using standard trigonometric substitution rules.",
    options: [
      "A. (1/6) sin²(3x) + C",
      "B. (1/3) sin²(3x) + C",
      "C. (-1/6) cos(6x) + C",
      "D. (1/2) sin²(3x) + C"
    ],
    answer: "A. (1/6) sin²(3x) + C"
  },
  {
    question: "WAEC Maths: Find the rate of change of the volume of a sphere with respect to its surface area at the exact instant when the radius is 3 cm.",
    options: [
      "A. 0.5 cm³/cm²",
      "B. 1.0 cm³/cm²",
      "C. 1.5 cm³/cm²",
      "D. 2.0 cm³/cm²"
    ],
    answer: "A. 0.5 cm³/cm²"
  },
  {
    question: "WAEC Maths: Differentiate the rational fraction function y = (1 + x) / (1 - x) with respect to x using the quotient theorem.",
    options: [
      "A. 2 / (1 - x)2",
      "B. -2 / (1 - x)2",
      "C. 2x / (1 - x)2",
      "D. 1 / (1 - x)2"
    ],
    answer: "A. 2 / (1 - x)2"
  },
  {
    question: "WAEC Maths: Find the general solution of the first-order differential equation dy/dx = 4xy² expressed explicitly in terms of y.",
    options: [
      "A. y = -1 / (2x² + C)",
      "B. y = e^(2x²) + C",
      "C. y = 2x²y + C",
      "D. y = -2 / (x² + C)"
    ],
    answer: "A. y = -1 / (2x² + C)"
  },
  {
    question: "WAEC Maths: Find the equation of the tangent line to the exponential curve mapping y = e^(2x) at the specific cross-coordinate location where x = 0.",
    options: [
      "A. y = 2x + 1",
      "B. y = x + 1",
      "C. y = 2x",
      "D. y = x"
    ],
    answer: "A. y = 2x + 1"
  },
  {
    question: "WAEC Maths: Evaluate the definite calculus integral of x √(x² + 9) dx integrated from boundary baseline x = 0 to x = 4.",
    options: [
      "A. 98/3",
      "B. 125/3",
      "C. 34/3",
      "D. 61/3"
    ],
    answer: "A. 98/3"
  },
  {
    question: "WAEC Maths: Calculate the limit as x approaches infinity of the rational polynomial term (3x² - 5x + 7) / (6x² + 11x - 2).",
    options: [
      "A. 0.5",
      "B. 2.0",
      "C. 0.0",
      "D. Infinity"
    ],
    answer: "A. 0.5"
  },
  {
    question: "WAEC Maths: A spherical metallic bearing shrinks uniformly due to cooling such that its radius drops at a rate of 0.02 cm/s. Find the rate of decrease of its volume when the radius is 5 cm.",
    options: [
      "A. 2π cm³/s",
      "B. 4π cm³/s",
      "C. π cm³/s",
      "D. 0.5π cm³/s"
    ],
    answer: "A. 2π cm³/s"
  },
  {
    question: "WAEC Maths: Find the indefinite integral of x cos(x) dx using the integration by parts rule.",
    options: [
      "A. x sin(x) + cos(x) + C",
      "B. x sin(x) - cos(x) + C",
      "C. -x sin(x) + cos(x) + C",
      "D. x cos(x) + sin(x) + C"
    ],
    answer: "A. x sin(x) + cos(x) + C"
  },
  {
    question: "WAEC Maths: Determine the values of x for which the function function y = 2x³ - 9x² - 24x + 11 is strictly decreasing.",
    options: [
      "A. -1 < x < 4",
      "B. x < -1 or x > 4",
      "C. -4 < x < 1",
      "D. x < -4 or x > 1"
    ],
    answer: "A. -1 < x < 4"
  },
  {
    question: "WAEC Maths: Evaluate the limit as x approaches π/4 of the trigonometric fraction (sin x - cos x) / (x - π/4).",
    options: [
      "A. √2",
      "B. 1/√2",
      "C. 1",
      "D. 0"
    ],
    answer: "A. √2"
  },
  {
    question: "WAEC Maths: Find the value of the constant scalar k if the integral of kx³ dx evaluated from boundary framework x = 1 to x = 2 is equal to 15.",
    options: [
      "A. 4",
      "B. 2",
      "C. 1",
      "D. 8"
    ],
    answer: "A. 4"
  }, {
    question: "WAEC Maths: Find the derivative of the function y = x * e^(-2x) with respect to x using the product rule.",
    options: [
      "A. e^(-2x) (1 - 2x)",
      "B. e^(-2x) (2x - 1)",
      "C. e^(-2x) (1 + 2x)",
      "D. -2e^(-2x)"
    ],
    answer: "A. e^(-2x) (1 - 2x)"
  },
  {
    question: "WAEC Maths: Evaluate the definite integral of (4 / (2x + 1)) dx evaluated across the interval from boundary limit x = 0 to x = 1.",
    options: [
      "A. 2 ln 3",
      "B. ln 3",
      "C. 4 ln 3",
      "D. 2 ln 2"
    ],
    answer: "A. 2 ln 3"
  },
  {
    question: "WAEC Maths: Calculate the absolute value of the area bounded by the curve y = 3x² - 6x and the horizontal axis line y = 0 from x = 0 to x = 2.",
    options: [
      "A. 4 sq units",
      "B. 2 sq units",
      "C. 6 sq units",
      "D. 8 sq units"
    ],
    answer: "A. 4 sq units"
  },
  {
    question: "WAEC Maths: Find the coordinates of the local maximum turning point on the curve defined by the equation y = x² + 16/x.",
    options: [
      "A. (-2, -12)",
      "B. (2, 12)",
      "C. (-2, 12)",
      "D. (2, -12)"
    ],
    answer: "A. (-2, -12)"
  },
  {
    question: "WAEC Maths: Evaluate the limit as x approaches 0 of the rational trigonometric function fraction (tan 3x) / (x * cos 2x).",
    options: [
      "A. 3",
      "B. 1.5",
      "C. 0",
      "D. Infinity"
    ],
    answer: "A. 3"
  },
  {
    question: "WAEC Maths: Calculate the exact slope value of the tangent line to the rational curve graph y = (2x - 1) / (x + 2) at the point where the line crosses the y-axis.",
    options: [
      "A. 1.25",
      "B. 0.25",
      "C. -0.25",
      "D. 1.00"
    ],
    answer: "A. 1.25"
  },
  {
    question: "WAEC Maths: Differentiate the composite logarithmic function y = ln(cos 3x) with respect to x using the chain rule.",
    options: [
      "A. -3 tan 3x",
      "B. -tan 3x",
      "C. 3 cot 3x",
      "D. -3 cot 3x"
    ],
    answer: "A. -3 tan 3x"
  },
  {
    question: "WAEC Maths: Find the indefinite integral of the function (x + 2) / √(x² + 4x + 7) dx where C represents the arbitrary constant of integration.",
    options: [
      "A. √(x² + 4x + 7) + C",
      "B. 2√(x² + 4x + 7) + C",
      "C. ln|x² + 4x + 7| + C",
      "D. (1/2)√(x² + 4x + 7) + C"
    ],
    answer: "A. √(x² + 4x + 7) + C"
  },
  {
    question: "WAEC Maths: A rectangular display board is to be designed with a total area of 54 cm² and 1.5 cm margins at the top and bottom, and 1 cm margins on the sides. Find the overall dimensions that maximize the printed area.",
    options: [
      "A. 6 cm by 9 cm",
      "B. 4 cm by 13.5 cm",
      "C. 3 cm by 18 cm",
      "D. 5 cm by 10.8 cm"
    ],
    answer: "A. 6 cm by 9 cm"
  },
  {
    question: "WAEC Maths: Calculate the value of the limit as x approaches 1 of the algebraic expression function (x⁴ - 1) / (x³ - 1).",
    options: [
      "A. 4/3",
      "B. 1",
      "C. 3/4",
      "D. 0"
    ],
    answer: "A. 4/3"
  },
  {
    question: "WAEC Maths: Find the coordinates of the point of inflection on the cubic graph curve modeled by y = 2x³ - 6x² + 4x - 3.",
    options: [
      "A. (1, -3)",
      "B. (1, 0)",
      "C. (2, -3)",
      "D. (0, -3)"
    ],
    answer: "A. (1, -3)"
  },
  {
    question: "WAEC Maths: Evaluate the definite integral of (x * e^(x²)) dx evaluated across the boundary intervals from x = 0 to x = 1.",
    options: [
      "A. (e - 1) / 2",
      "B. e - 1",
      "C. e / 2",
      "D. (e + 1) / 2"
    ],
    answer: "A. (e - 1) / 2"
  },
  {
    question: "WAEC Maths: The velocity v m/s of a moving particle along a straight path is v = 3t² - 8t + 5. If it starts from the origin, calculate its minimum displacement position.",
    options: [
      "A. 0.44 meters",
      "B. 1.12 meters",
      "C. 2.33 meters",
      "D. 0.00 meters"
    ],
    answer: "A. 0.44 meters"
  },
  {
    question: "WAEC Maths: Evaluate the indefinite integral of cos³x dx using standard trigonometric substitution frameworks.",
    options: [
      "A. sin x - (1/3) sin³x + C",
      "B. sin x + (1/3) sin³x + C",
      "C. (1/4) cos⁴x + C",
      "D. -sin x + (1/3) sin³x + C"
    ],
    answer: "A. sin x - (1/3) sin³x + C"
  },
  {
    question: "WAEC Maths: Find the rate of change of the circumference of a circle with respect to its area at the exact instant when the radius is 5 cm.",
    options: [
      "A. 0.2 cm/cm²",
      "B. 0.1 cm/cm²",
      "C. 0.5 cm/cm²",
      "D. 1.0 cm/cm²"
    ],
    answer: "A. 0.2 cm/cm²"
  },
  {
    question: "WAEC Maths: Differentiate the rational algebraic term function y = x / √(x² + 1) with respect to x using the quotient and chain rule.",
    options: [
      "A. 1 / (x² + 1)^(3/2)",
      "B. 1 / (x² + 1)^(1/2)",
      "C. x / (x² + 1)^(3/2)",
      "D. -1 / (x² + 1)^(3/2)"
    ],
    answer: "A. 1 / (x² + 1)^(3/2)"
  },
  {
    question: "WAEC Maths: Find the general solution of the differential equation dy/dx = (1 + y²) / (1 + x²) expressed explicitly in terms of y.",
    options: [
      "A. y = (x + C) / (1 - Cx)",
      "B. y = x + C",
      "C. y = ln|1 + x²| + C",
      "D. y = tan(x + C)"
    ],
    answer: "A. y = (x + C) / (1 - Cx)"
  },
  {
    question: "WAEC Maths: Find the equation of the normal line to the curve y = ln(x) at the point where the curve crosses the x-axis.",
    options: [
      "A. x + y - 1 = 0",
      "B. x - y - 1 = 0",
      "C. x + y + 1 = 0",
      "D. x - y + 1 = 0"
    ],
    answer: "A. x + y - 1 = 0"
  },
  {
    question: "WAEC Maths: Evaluate the definite calculus integral of (x / (x² + 1)) dx integrated across the boundary from x = 0 to x = 3.",
    options: [
      "A. 0.5 ln 10",
      "B. ln 10",
      "C. 2 ln 10",
      "D. 0.5 ln 9"
    ],
    answer: "A. 0.5 ln 10"
  },
  {
    question: "WAEC Maths: Calculate the limit as x approaches infinity of the expression ((2x - 1)(3x + 5)) / (4x² - 9).",
    options: [
      "A. 1.5",
      "B. 0.5",
      "C. 0.0",
      "D. Infinity"
    ],
    answer: "A. 1.5"
  },
  {
    question: "WAEC Maths: A cylindrical block expands uniformly due to heating such that its radius increases at 0.01 cm/s and its height increases at 0.02 cm/s. Find the rate of increase of its volume when radius is 5 cm and height is 10 cm.",
    options: [
      "A. 1.5π cm³/s",
      "B. 1.0π cm³/s",
      "C. 2.0π cm³/s",
      "D. 0.5π cm³/s"
    ],
    answer: "A. 1.5π cm³/s"
  },
  {
    question: "WAEC Maths: Find the indefinite integral of x * ln(x) dx using the integration by parts theorem.",
    options: [
      "A. (x² / 2) ln(x) - x² / 4 + C",
      "B. (x² / 2) ln(x) + x² / 4 + C",
      "C. x² ln(x) - x² + C",
      "D. (x / 2) ln(x) - x / 4 + C"
    ],
    answer: "A. (x² / 2) ln(x) - x² / 4 + C"
  },
  {
    question: "WAEC Maths: Determine the values of x for which the polynomial path function curve y = x³ - 6x² - 15x + 9 is strictly increasing.",
    options: [
      "A. x < -1 or x > 5",
      "B. -1 < x < 5",
      "C. x < -5 or x > 1",
      "D. -5 < x < 1"
    ],
    answer: "A. x < -1 or x > 5"
  },
  {
    question: "WAEC Maths: Evaluate the limit as x approaches 0 of the trigonometric expression framework fraction (x * sin x) / (1 - cos x).",
    options: [
      "A. 2",
      "B. 1",
      "C. 0",
      "D. 0.5"
    ],
    answer: "A. 2"
  },
  {
    question: "WAEC Maths: Find the value of the constant scalar variable k if the integral of (3x² + k) dx evaluated from boundary framework x = 1 to x = 2 is exactly equal to 10.",
    options: [
      "A. 3",
      "B. 2",
      "C. 1",
      "D. 4"
    ],
    answer: "A. 3"
  },
{ 
    question: "WAEC Maths: Find the 11th term of the Arithmetic Progression (A.P.): -5, -1, 3, 7...", 
    options: ["A. 35", "B. 40", "C. 45", "D. 55"], 
    answer: "A. 35" 
},
{ 
    question: "WAEC Maths: Solve the quadratic equation by factoring: 2x² - 5x - 3 = 0.", 
    options: ["A. x = 3 or x = -1/2", "B. x = -3 or x = 1/2", "C. x = 3 or x = 1/2", "D. x = -3 or x = -1/2"], 
    answer: "A. x = 3 or x = -1/2" 
},
{ 
    question: "WAEC Maths: The sum of the interior angles of a regular polygon is 1440°. How many sides does the polygon have?", 
    options: ["A. 8", "B. 10", "C. 12", "D. 14"], 
    answer: "B. 10" 
},
{ 
    question: "WAEC Maths: A bag contains 4 red counters and 6 black counters. If two counters are picked at random one after the other without replacement, find the probability that both are red.", 
    options: ["A. 2/15", "B. 4/25", "C. 1/3", "D. 6/25"], 
    answer: "A. 2/15" 
},
{ 
    question: "WAEC Maths: If y varies inversely as the square of x and y = 4 when x = 3, find y when x = 6.", 
    options: ["A. 1", "B. 2", "C. 4", "D. 9"], 
    answer: "A. 1" 
},
{ 
    question: "WAEC Maths: Calculate the determinant of the matrix [[3, 5], [2, 4]].", 
    options: ["A. 2", "B. -2", "C. 22", "D. 14"], 
    answer: "A. 2" 
},
{ 
    question: "WAEC Maths: Differentiate y = 3x³ - 5x² + 2x with respect to x.", 
    options: ["A. 9x² - 10x + 2", "B. 3x² - 5x + 2", "C. 9x³ - 10x² + 2", "D. 6x² - 5x"], 
    answer: "A. 9x² - 10x + 2" 
},
{ 
    question: "WAEC Maths: Evaluate the definite integral of (2x + 3) dx from x = 1 to x = 3.", 
    options: ["A. 14", "B. 12", "C. 16", "D. 20"], 
    answer: "A. 14" 
},
{ 
    question: "WAEC Maths: If the bearing of town A from town B is 240°, what is the bearing of town B from town A?", 
    options: ["A. 060°", "B. 120°", "C. 150°", "D. 300°"], 
    answer: "A. 060°" 
},
{ 
    question: "WAEC Maths: Find the value of x if 3^(2x+1) = 243.", 
    options: ["A. 2", "B. 3", "C. 4", "D. 5"], 
    answer: "A. 2" 
},
{ 
    question: "WAEC Maths: A sector of a circle of radius 14cm subtends an angle of 60° at the centre. Calculate the perimeter of the sector. (Take π = 22/7).", 
    options: ["A. 42.67 cm", "B. 14.67 cm", "C. 28.67 cm", "D. 56.33 cm"], 
    answer: "A. 42.67 cm" 
},
{ 
    question: "WAEC Maths: Given that tan θ = 4/3 and θ is an acute angle, find the value of sin θ + cos θ.", 
    options: ["A. 7/5", "B. 1/5", "C. 5/7", "D. 12/5"], 
    answer: "A. 7/5" 
},
{ 
    question: "WAEC Maths: The mean of the numbers 3, 6, 4, x, and 7 is 5. Find the value of x.", 
    options: ["A. 5", "B. 4", "C. 6", "D. 3"], 
    answer: "A. 5" 
},
{ 
    question: "WAEC Maths: Make t the subject of the formula: v = u + at.", 
    options: ["A. t = (v - u) / a", "B. t = (u - v) / a", "C. t = v - u - a", "D. t = a / (v - u)"], 
    answer: "A. t = (v - u) / a" 
},
{ 
    question: "WAEC Maths: Rationalize the expression: 2 / (√3 - 1).", 
    options: ["A. √3 + 1", "B. √3 - 1", "C. 2√3 + 2", "D. (√3 + 1) / 2"], 
    answer: "A. √3 + 1" 
},
{ 
    question: "WAEC Maths: Find the equation of the line passing through the point (2, 3) with a gradient of 4.", 
    options: ["A. y = 4x - 5", "B. y = 4x + 5", "C. y = 4x - 11", "D. y = 4x + 11"], 
    answer: "A. y = 4x - 5" 
},
{ 
    question: "WAEC Maths: Express 0.0004327 in standard form correct to 3 significant figures.", 
    options: ["A. 4.33 × 10⁻⁴", "B. 4.32 × 10⁻⁴", "C. 4.33 × 10⁴", "D. 4.327 × 10⁻⁴"], 
    answer: "A. 4.33 × 10⁻⁴" 
},
{ 
    question: "WAEC Maths: The universal set U = {1, 2, 3, 4, 5, 6, 7, 8}, set A = {2, 4, 6, 8} and set B = {3, 6, 7}. Find (A ∩ B)', the complement of the intersection of A and B.", 
    options: ["A. {1, 2, 3, 4, 5, 7, 8}", "B. {6}", "C. {1, 5}", "D. {2, 3, 4, 7, 8}"], 
    answer: "A. {1, 2, 3, 4, 5, 7, 8}" 
},
{ 
    question: "WAEC Maths: Calculate the simple interest on ₦30,000 for 3 and a half years at 5% per annum.", 
    options: ["A. ₦5,250", "B. ₦4,500", "C. ₦6,000", "D. ₦5,500"], 
    answer: "A. ₦5,250" 
},
{
    question: "WAEC Maths (Advanced): Find the derivative of y = ln(3x² - 5x + 2) with respect to x using the chain rule.",
    options: ["A. (6x - 5) / (3x² - 5x + 2)", "B. 1 / (3x² - 5x + 2)", "C. (6x) / (3x² - 5x + 2)", "D. 6x - 5"],
    answer: "A. (6x - 5) / (3x² - 5x + 2)"
},
{
    question: "WAEC Maths (Advanced): Evaluate the definite integral of (e^(2x) + x) dx from x = 0 to x = 1.",
    options: ["A. 0.5e²", "B. 0.5e² - 0.5", "C. 0.5e² + 0.5", "D. e²"],
    answer: "A. 0.5e²"
},
{
    question: "WAEC Maths (Advanced): Find the equations of the tangents to the circle x² + y² = 25 which are parallel to the line 3x + 4y = 0.",
    options: ["A. 3x + 4y ± 25 = 0", "B. 3x + 4y ± 5 = 0", "C. 4x - 3y ± 25 = 0", "D. 3x - 4y ± 5 = 0"],
    answer: "A. 3x + 4y ± 25 = 0"
},
{
    question: "WAEC Maths (Advanced): Find the coefficient of x⁴ in the binomial expansion of (2x - 3)⁶.",
    options: ["A. 2160", "B. -2160", "C. 4860", "D. -4860"],
    answer: "A. 2160"
},
{
    question: "WAEC Maths (Advanced): If log₂ x + log₄ x + log₁₆ x = 7, find the value of x.",
    options: ["A. 16", "B. 8", "C. 32", "D. 64"],
    answer: "A. 16"
},
{
    question: "WAEC Maths (Advanced): Calculate the shortest distance from the point (3, 4) to the line 5x + 12y - 7 = 0.",
    options: ["A. 4 units", "B. 3 units", "C. 5 units", "D. 2 units"],
    answer: "A. 4 units"
},
{
    question: "WAEC Maths (Advanced): If vector A = 2i + mj - 3k and vector B = mi - j + 5k are perpendicular, find the value of the scalar m.",
    options: ["A. 15", "B. -15", "C. 5", "D. -5"],
    answer: "A. 15"
},
{
    question: "WAEC Maths (Advanced): Solve the trigonometric equation 3cos²θ - 4sinθcosθ + sin²θ = 0 for values of tanθ.",
    options: ["A. tanθ = 1 or 3", "B. tanθ = -1 or -3", "C. tanθ = 1/3 or 1", "D. tanθ = -1/3 or 1"],
    answer: "A. tanθ = 1 or 3"
},
{
    question: "WAEC Maths (Advanced): Find the sum to infinity of the geometric progression: 8, 8/3, 8/9, 8/27, ...",
    options: ["A. 12", "B. 16", "C. 24", "D. 10"],
    answer: "A. 12"
},
{
    question: "WAEC Maths (Advanced): The position vectors of points P and Q are 3i - 2j and i + 4j respectively. Find the position vector of the point R which divides PQ externally in the ratio 2:1.",
    options: ["A. -i + 10j", "B. 2i + 2j", "C. -i + 6j", "D. i - 10j"],
    answer: "A. -i + 10j"
},
{
    question: "WAEC Maths (Advanced): A projectile is fired with an initial velocity of 40 m/s at an angle of 30° to the horizontal surface. Calculate its maximum height. (Take g = 10 m/s²).",
    options: ["A. 20 m", "B. 40 m", "C. 80 m", "D. 10 m"],
    answer: "A. 20 m"
},
{
    question: "WAEC Maths (Advanced): Resolve the rational algebraic fraction (7x - 1) / (x² - x - 2) into standard partial fractions.",
    options: ["A. 4/(x-2) + 3/(x+1)", "B. 5/(x-2) + 2/(x+1)", "C. 3/(x-2) + 4/(x+1)", "D. 4/(x-2) - 3/(x+1)"],
    answer: "A. 4/(x-2) + 3/(x+1)"
},
{
    question: "WAEC Maths (Advanced): Find the inverse of the 2x2 matrix A = [[4, 3], [5, 4]].",
    options: ["A. [[4, -3], [-5, 4]]", "B. [[-4, 3], [5, -4]]", "C. [[4, 5], [3, 4]]", "D. [[1, 0], [0, 1]]"],
    answer: "A. [[4, -3], [-5, 4]]"
},
{
    question: "WAEC Maths (Advanced): Find the limit as x approaches 3 of the rational function (x² - 9) / (x² - 2x - 3).",
    options: ["A. 1.5", "B. 0", "C. 3", "D. Infinity"],
    answer: "A. 1.5"
},
{
    question: "WAEC Maths (Advanced): A particle of mass 4 kg moves along a straight path under the action of a force F = (12t²) N. Find its velocity at t = 2 seconds if it starts from rest.",
    options: ["A. 8 m/s", "B. 16 m/s", "C. 24 m/s", "D. 32 m/s"],
    answer: "A. 8 m/s"
},
{
    question: "WAEC Maths (Advanced): Find the coordinate equation of the normal line to the parabola y² = 8x at the point (2, 4).",
    options: ["A. x + y - 6 = 0", "B. x - y + 2 = 0", "C. x + y + 6 = 0", "D. 2x + y - 8 = 0"],
    answer: "A. x + y - 6 = 0"
},
{
    question: "WAEC Maths (Advanced): In a group of 10 students, 6 study physics and 5 study chemistry. If 3 study both, find the probability that a student chosen at random studies neither.",
    options: ["A. 0.2", "B. 0.1", "C. 0.3", "D. 0.4"],
    answer: "A. 0.2"
},
{
    question: "WAEC Maths (Advanced): Find the general solution to the differential equation dy/dx = 3x²y in terms of y.",
    options: ["A. y = C * e^(x³)", "B. y = x³ + C", "C. y = e^(3x²)", "D. y = C * e^(3x)"],
    answer: "A. y = C * e^(x³)"
},
{
    question: "WAEC Maths (Advanced): A binary operation * on the set of real numbers is defined by a * b = a + b - 2ab. Find the inverse of 3 under this operation, given the identity element is 0.",
    options: ["A. 0.6", "B. -0.6", "C. 3/5", "D. -3/5"],
    answer: "A. 0.6"
},
{
    question: "WAEC Maths (Advanced): Calculate the standard deviation of the following set of values to 2 decimal places: 10, 12, 15, 18, 20.",
    options: ["A. 3.67", "B. 13.44", "C. 3.91", "D. 4.12"],
    answer: "A. 3.67"
},
{
    question: "WAEC Maths (Advanced): Find the area bounded by the curve y = x³ - 4x and the x-axis from x = 0 to x = 2.",
    options: ["A. 4 sq units", "B. 2 sq units", "C. 8 sq units", "D. 6 sq units"],
    answer: "A. 4 sq units"
},
{
    question: "WAEC Maths (Advanced): Find the focal coordinates of the ellipse defined by (x²/25) + (y²/16) = 1.",
    options: ["A. (±3, 0)", "B. (0, ±3)", "C. (±4, 0)", "D. (0, ±4)"],
    answer: "A. (±3, 0)"
},
{
    question: "WAEC Maths (Advanced): If the roots of the quadratic equation 2x² - kx + 8 = 0 are equal, find the possible values of the scalar k.",
    options: ["A. ±8", "B. ±4", "C. ±16", "D. ±2"],
    answer: "A. ±8"
},
{
    question: "WAEC Maths (Advanced): Express the complex scalar z = 1 + i√3 in polar coordinates system form.",
    options: ["A. 2(cos60° + i sin60°)", "B. 2(cos30° + i sin30°)", "C. 4(cos60° + i sin60°)", "D. 2(cos45° + i sin45°)"],
    answer: "A. 2(cos60° + i sin60°)"
},
{
    question: "WAEC Maths (Advanced): Differentiate y = sin³(2x) with respect to x using structural trigonometric rules.",
    options: ["A. 6sin²(2x)cos(2x)", "B. 3sin²(2x)cos(2x)", "C. 6sin(2x)cos(2x)", "D. 2sin²(2x)"],
    answer: "A. 6sin²(2x)cos(2x)"
},
{
    question: "WAEC Maths (Advanced): Find the equation of the circle whose diameter has endpoints at A(-1, 2) and B(5, 6).",
    options: ["A. x² + y² - 4x - 8y + 7 = 0", "B. x² + y² + 4x + 8y - 7 = 0", "C. x² + y² - 2x - 4y + 5 = 0", "D. x² + y² - 4x - 8y - 7 = 0"],
    answer: "A. x² + y² - 4x - 8y + 7 = 0"
},
{
    question: "WAEC Maths (Advanced): Calculate the scalar value of the dot product (A · B) if A = 4i - j + 2k and B = i + 3j - k.",
    options: ["A. -1", "B. 1", "C. 5", "D. -3"],
    answer: "A. -1"
},
{
    question: "WAEC Maths (Advanced): Solve for x in the domain 0° ≤ x ≤ 180° if cos(2x) = -0.5.",
    options: ["A. 60° or 120°", "B. 30° or 150°", "C. 45° or 135°", "D. 75° or 105°"],
    answer: "A. 60° or 120°"
},
{
    question: "WAEC Maths (Advanced): The variance of a binomial distribution with parameters n = 100 and success p = 0.2 is equal to:",
    options: ["A. 16", "B. 20", "C. 80", "D. 4"],
    answer: "A. 16"
},
{
    question: "WAEC Maths (Advanced): Find the absolute value of acceleration of a body executing simple harmonic motion at displacement x = 0.5m if its angular frequency ω = 4 rad/s.",
    options: ["A. 8 m/s²", "B. 2 m/s²", "C. 4 m/s²", "D. 16 m/s²"],
    answer: "A. 8 m/s²"
},
{
    question: "WAEC Maths (Advanced): Evaluate the limit as x approaches infinity of the expression (5x³ - 2x + 1) / (2x³ + 4x²).",
    options: ["A. 2.5", "B. 0", "C. Infinity", "D. 0.5"],
    answer: "A. 2.5"
},
{
    question: "WAEC Maths (Advanced): Evaluate the definite calculus integral of sin(3x) dx evaluated from boundary x = 0 to x = π/6.",
    options: ["A. 1/3", "B. -1/3", "C. 1", "D. 0"],
    answer: "A. 1/3"
},
{
    question: "WAEC Maths (Advanced): If matrix M = [[x, 3], [2, x]] has a determinant of 10 and x is positive, find x.",
    options: ["A. 4", "B. 2", "C. 16", "D. 3"],
    answer: "A. 4"
},
{
    question: "WAEC Maths (Advanced): Find the center coordinates of the circle expressed by x² + y² + 8x - 10y - 8 = 0.",
    options: ["A. (-4, 5)", "B. (4, -5)", "C. (-8, 10)", "D. (8, -10)"],
    answer: "A. (-4, 5)"
},
{
    question: "WAEC Maths (Advanced): Find the slope value of the normal line to the radical path curve y = √(x) at the point (4, 2).",
    options: ["A. -4", "B. 0.25", "C. -0.25", "D. 4"],
    answer: "A. -4"
},
{
    question: "WAEC Maths (Advanced): A stone dropped into a calm lake creates ripples that expand in circles. If the radius increases at 3 cm/s, find the rate of change of area when radius is 10 cm.",
    options: ["A. 60π cm²/s", "B. 30π cm²/s", "C. 20π cm²/s", "D. 100π cm²/s"],
    answer: "A. 60π cm²/s"
},
{
    question: "WAEC Maths (Advanced): Find the probability of throwing exactly 3 heads in 5 tosses of an unbiased structural coin.",
    options: ["A. 5/16", "B. 1/32", "C. 5/32", "D. 3/16"],
    answer: "A. 5/16"
},
{
    question: "WAEC Maths (Advanced): If vector U = 5i - 12j, find the corresponding unit vector direction matrix.",
    options: ["A. (5/13)i - (12/13)j", "B. (5/17)i - (12/17)j", "C. 5i - 12j", "D. (1/13)i - (1/13)j"],
    answer: "A. (5/13)i - (12/13)j"
},
{
    question: "WAEC Maths (Advanced): Find the local minimum value coordinate height of the quadratic curve y = x² - 6x + 14.",
    options: ["A. 5", "B. 3", "C. 14", "D. -4"],
    answer: "A. 5"
},
{
    question: "WAEC Maths (Advanced): Calculate the work done when a force vector F = (3i + 4j) N displaces an object along vector s = (2i - j) m.",
    options: ["A. 2 Joules", "B. 10 Joules", "C. 6 Joules", "D. -4 Joules"],
    answer: "A. 2 Joules"
},
{
    question: "WAEC Maths (Advanced): Find the coordinates of the center of a circle which passes through the points (0,0), (6,0), and (0,8).",
    options: ["A. (3, 4)", "B. (4, 3)", "C. (0, 0)", "D. (6, 8)"],
    answer: "A. (3, 4)"
},
{
    question: "WAEC Maths (Advanced): Calculate the derivative of y = sin²(4x) with respect to x using structural trigonometric rules.",
    options: ["A. 8sin(4x)cos(4x)", "B. 4sin(4x)cos(4x)", "C. 2sin(4x)", "D. 8cos(4x)"],
    answer: "A. 8sin(4x)cos(4x)"
},
{
    question: "WAEC Maths (Advanced): Evaluate the limit as x approaches 2 of the function (x³ - 8) / (x - 2).",
    options: ["A. 12", "B. 4", "C. 0", "D. Infinity"],
    answer: "A. 12"
},
{
    question: "WAEC Maths (Advanced): If a * b = a² + b - ab, find the value of x if 2 * x = 11 under this binary operation.",
    options: ["A. -7", "B. 7", "C. 3", "D. -3"],
    answer: "A. -7"
},
{
    question: "WAEC Maths (Advanced): Find the range of values of x for which the inequality 2x² - 5x - 3 < 0 holds true.",
    options: ["A. -1/2 < x < 3", "B. x < -1/2 or x > 3", "C. -3 < x < 1/2", "D. x < -3 or x > 1/2"],
    answer: "A. -1/2 < x < 3"
},
{
    question: "WAEC Maths (Advanced): If log₅(x² - 3x) = 1, find the possible values of x.",
    options: ["A. 5 or -2", "B. -5 or 2", "C. 5 or -1", "D. 3 or -2"],
    answer: "A. 5 or -2"
},
{
    question: "WAEC Maths (Advanced): Find the equation of the line perpendicular to 2x - 3y = 6 and passing through the origin (0,0).",
    options: ["A. 3x + 2y = 0", "B. 2x + 3y = 0", "C. 3x - 2y = 0", "D. 2x - 3y = 0"],
    answer: "A. 3x + 2y = 0"
},
{
    question: "WAEC Maths (Advanced): Evaluate the definite calculus integral of cos(2x) dx evaluated from boundary x = 0 to x = π/4.",
    options: ["A. 0.5", "B. 1", "C. -0.5", "D. 0"],
    answer: "A. 0.5"
},
{
    question: "WAEC Maths (Advanced): Calculate the cross product vector magnitude |A × B| if vector A = 2i + j and vector B = i + 3j.",
    options: ["A. 5 units", "B. √5 units", "C. 7 units", "D. √35 units"],
    answer: "A. 5 units"
},
{
    question: "WAEC Maths (Advanced): The 2nd term of a geometric sequence is 6 and the 5th term is 162. Find the 4th term.",
    options: ["A. 54", "B. 18", "C. 48", "D. 108"],
    answer: "A. 54"
},
{
    question: "WAEC Maths (Advanced): A standard die is rolled three times. Find the probability of getting a 6 at least once.",
    options: ["A. 91/216", "B. 125/216", "C. 1/216", "D. 25/216"],
    answer: "A. 91/216"
},
{
    question: "WAEC Maths (Advanced): Find the slope value of the curve y = x³ - 3x² + 4x - 5 at the point where the line crosses the y-axis.",
    options: ["A. 4", "B. -5", "C. 1", "D. 0"],
    answer: "A. 4"
},
{
    question: "WAEC Maths (Advanced): Express the fractional algebraic term 1 / (x(x + 1)) as resolved partial fractions.",
    options: ["A. 1/x - 1/(x+1)", "B. 1/(x+1) - 1/x", "C. 1/x + 1/(x+1)", "D. 2/x - 1/(x+1)"],
    answer: "A. 1/x - 1/(x+1)"
},
{
    question: "WAEC Maths (Advanced): Find the value of m for which the simultaneous linear equations 3x + my = 5 and 6x + 4y = 10 have infinite solutions.",
    options: ["A. 2", "B. 4", "C. 1", "D. 8"],
    answer: "A. 2"
},
{
    question: "WAEC Maths (Advanced): If cos θ = -12/13 and θ lies in the second quadrant (90° < θ < 180°), find the exact value of cosec θ.",
    options: ["A. 13/5", "B. -13/5", "C. 13/12", "D. -13/12"],
    answer: "A. 13/5"
},
{
    question: "WAEC Maths (Advanced): Find the coordinates of the focus of the parabola expressed by y² - 12x = 0.",
    options: ["A. (3, 0)", "B. (0, 3)", "C. (-3, 0)", "D. (0, -3)"],
    answer: "A. (3, 0)"
},
{
    question: "WAEC Maths (Advanced): Calculate the radius of the circle defined by the analytical equation 2x² + 2y² - 8x + 12y - 10 = 0.",
    options: ["A. 4 units", "B. √18 units", "C. 16 units", "D. 5 units"],
    answer: "A. 4 units"
},
{
    question: "WAEC Maths (Advanced): Differentiate y = √(4x² + 9) with respect to x using calculus derivation theorems.",
    options: ["A. 4x / √(4x² + 9)", "B. 1 / (2√(4x² + 9))", "C. 8x / √(4x² + 9)", "D. 4x"],
    answer: "A. 4x / √(4x² + 9)"
},
{
    question: "WAEC Maths (Advanced): Find the sum of the first 20 terms of the arithmetic series: 5 + 8 + 11 + 14 + ...",
    options: ["A. 670", "B. 640", "C. 710", "D. 1340"],
    answer: "A. 670"
},
{
    question: "WAEC Maths (Advanced): If vector P = 5i + 12j, calculate the directional projection coordinate along the vector i.",
    options: ["A. 5", "B. 12", "C. 13", "D. 5/13"],
    answer: "A. 5"
},
{
    question: "WAEC Maths (Advanced): Find the modulus value of the structural complex number configuration z = (3 + 4i) / (1 - i).",
    options: ["A. 2.5√2", "B. 5", "C. √5", "D. 2.5"],
    answer: "A. 2.5√2"
},
{
    question: "WAEC Maths (Advanced): Find the area under the curve y = 3x² from x = 1 to x = 3 bounded by the horizontal axis.",
    options: ["A. 26 sq units", "B. 27 sq units", "C. 28 sq units", "D. 25 sq units"],
    answer: "A. 26 sq units"
},
{
    question: "WAEC Maths (Advanced): For what values of x is the matrix row [[x-1, 2], [3, x-2]] singular?",
    options: ["A. 4 or -1", "B. -4 or 1", "C. 3 or -2", "D. -3 or 2"],
    answer: "A. 4 or -1"
},
{
    question: "WAEC Maths (Advanced): A box contains 5 red, 3 green, and 2 blue marbles. If two marbles are chosen at random without replacement, find the probability that they are of different colors.",
    options: ["A. 31/45", "B. 14/45", "C. 7/9", "D. 2/9"],
    answer: "A. 31/45"
},
{
    question: "WAEC Maths (Advanced): Find the value of k for which the expression x² - (k + 2)x + 4 = 0 has a single perfect matching real root.",
    options: ["A. 2 or -6", "B. -2 or 6", "C. 4 or -4", "D. 0 or 4"],
    answer: "A. 2 or -6"
},
{
    question: "WAEC Maths (Advanced): Find the equation of the line passing through (1, 5) which is parallel to the line y = 3x - 7.",
    options: ["A. y = 3x + 2", "B. y = 3x - 2", "C. y = -3x + 8", "D. y = 3x - 14"],
    answer: "A. y = 3x + 2"
},
{
    question: "WAEC Maths (Advanced): Find the acceleration of a moving object at t = 3 seconds if its distance vector is modeled by s = t³ - 4t² + 5t.",
    options: ["A. 10 m/s²", "B. 18 m/s²", "C. 2 m/s²", "D. 14 m/s²"],
    answer: "A. 10 m/s²"
},
{
    question: "WAEC Maths (Advanced): Find the scalar product value (U · V) of perpendicular vectors if the expression is (2i + kj) · (5i - 2j) = 0.",
    options: ["A. 5", "B. -5", "C. 10", "D. -10"],
    answer: "A. 5"
},
{
    question: "WAEC Maths (Advanced): Simplify completely the expression: cos(180° + θ) + cos(180° - θ).",
    options: ["A. -2cos θ", "B. 0", "C. 2cos θ", "D. -2sin θ"],
    answer: "A. -2cos θ"
},
{
    question: "WAEC Maths (Advanced): Expand (1 - 2x)⁻¹ up to the third term using the binomial series theorem for small values of x.",
    options: ["A. 1 + 2x + 4x²", "B. 1 - 2x + 4x²", "C. 1 + 2x - 4x²", "D. 1 - 2x - 4x²"],
    answer: "A. 1 + 2x + 4x²"
},
{
    question: "WAEC Maths (Advanced): Find the coordinates of the midpoint of the chord cuts on the line y = x + 2 by the circle x² + y² = 10.",
    options: ["A. (-1, 1)", "B. (1, -1)", "C. (0, 2)", "D. (-2, 0)"],
    answer: "A. (-1, 1)"
},
{
    question: "WAEC Maths (Advanced): If y = x * sin x, find dy/dx using the product rule of calculus.",
    options: ["A. sin x + x * cos x", "B. cos x", "C. sin x - x * cos x", "D. x * cos x"],
    answer: "A. sin x + x * cos x"
},
{
    question: "WAEC Maths (Advanced): Find the coefficient of variance of a data structure if its mean is 20 and its standard deviation is 4.",
    options: ["A. 20%", "B. 5%", "C. 80%", "D. 40%"],
    answer: "A. 20%"
},
{
    question: "WAEC Maths (Advanced): Solve for the general base variable structure value if log_x 32 = 5/2.",
    options: ["A. 4", "B. 2", "C. 8", "D. 16"],
    answer: "A. 4"
},
{
    question: "WAEC Maths (Advanced): Find the rate at which the volume of a sphere is increasing when its radius is 5 cm, given that the radius expands at 2 cm/s.",
    options: ["A. 200π cm³/s", "B. 100π cm³/s", "C. 50π cm³/s", "D. 400π cm³/s"],
    answer: "A. 200π cm³/s"
},
{
    question: "WAEC Maths (Advanced): Find the value of x if the mean of the numbers x-3, x-1, x, x+2, and x+7 is equal to 10.",
    options: ["A. 9", "B. 10", "C. 8", "D. 11"],
    answer: "A. 9"
},
{
    question: "WAEC Maths (Advanced): Find the coordinates of the vertex of the quadratic curve mapping y = 2x² - 8x + 3.",
    options: ["A. (2, -5)", "B. (-2, 27)", "C. (2, 3)", "D. (4, 3)"],
    answer: "A. (2, -5)"
},
{
    question: "WAEC Maths (Advanced): If tan A = 1/2 and tan B = 1/3, find the exact value of the compound angle expression tan(A + B).",
    options: ["A. 1", "B. 5/6", "C. 1/6", "D. 0"],
    answer: "A. 1"
},
{
    question: "WAEC Maths (Advanced): Find the sample variance value of the following list scores: 3, 5, 7, 9, 11.",
    options: ["A. 8", "B. 10", "C. 2.82", "D. 4"],
    answer: "A. 8"
},
{
    question: "WAEC Maths (Advanced): Calculate the total number of arrangements of the letters in the word 'RESONANCE'.",
    options: ["A. 90,720", "B. 362,880", "C. 45,360", "D. 181,440"],
    answer: "A. 90,720"
}

]
,
   



 English: [
{
    question: "WAEC English: Choose the correct option to fill the blank. The Principal, as well as the teachers, ______ arriving for the meeting today.",
    options: ["A. is", "B. are", "C. were", "D. have been"],
    answer: "A. is"
},
{
    question: "WAEC English: Fill the blank. By the time the doctor arrived, the patient _________.",
    options: ["A. died", "B. has died", "C. had died", "D. was dying"],
    answer: "C. had died"
},{
    question: "<strong>Read the following passage carefully and answer the question that follows.</strong><br><br>For decades, the economic landscape of sub-Saharan Africa has been heavily tethered to primary agricultural production. However, a silent revolution is currently afoot. In industrial clusters across West Africa, traditional farming communities are rapidly morphing into tech-driven agro-allied hubs. This metamorphosis is not merely a superficial shift in tools, but a profound systemic restructuring. Local agronomists, who once calculated crop yields using archaic heuristics, now rely on predictive algorithmic models that anticipate soil moisture deficits weeks before they manifest. Skeptics originally disparaged these technological interventions as transient, overly idealistic gimmicks unsuited for the global south. Yet, the empirical proof is clear: harvest breaking losses have nose-dived by forty percent. Despite these distinct achievements, the longevity of this green renaissance hangs in a delicate balance. It is threatened daily by an acute deficiency of long-term capital investments and a deeply fragmented regional supply chain network that drives transportation costs to prohibitive heights.<br><br><strong>Question 1:</strong> According to the passage, the introduction of technological tools into West African agriculture has fundamentally changed things by:",
    options: [
      "A. Creating a transient and idealistic shift in farming tools",
      "B. Replacing human agronomists entirely with computer operations",
      "C. Triggering a deep, systemic structural transformation in the sector",
      "D. Lowering regional transportation costs across country borders"
    ],
    answer: "C. Triggering a deep, systemic structural transformation in the sector"
  },
  {
    question: "<strong>Comprehension Passage Reference:</strong><br>...Skeptics originally disparaged these technological interventions as transient, overly idealistic gimmicks unsuited for the global south. Yet, the empirical proof is clear: harvest breaking losses have nose-dived by forty percent...<br><br><strong>Question 2:</strong> The author uses the phrase <strong>'have nose-dived'</strong> to indicate that harvest losses have:",
    options: [
      "A. Become highly volatile and unpredictable",
      "B. Decreased sharply and remarkably",
      "C. Maintained a steady, progressive growth path",
      "D. Completely collapsed the farming economy"
    ],
    answer: "B. Decreased sharply and remarkably"
  },
  {
    question: "<strong>Comprehension Passage Reference:</strong><br>...Local agronomists, who once calculated crop yields using archaic heuristics, now rely on predictive algorithmic models...<br><br><strong>Question 3:</strong> Which of the following words can accurately replace <strong>'archaic'</strong> as used in the context of the passage?",
    options: [
      "A. Technical",
      "B. Obsolete",
      "C. Efficient",
      "D. Complex"
    ],
    answer: "B. Obsolete"
  },
  {
    question: "<strong>Comprehension Passage Reference:</strong><br>...Despite these distinct achievements, the longevity of this green renaissance hangs in a delicate balance. It is threatened daily by an acute deficiency of long-term capital investments...<br><br><strong>Question 4:</strong> Based on the passage, the ultimate survival of this agricultural transformation is primarily threatened by:",
    options: [
      "A. The persistent doubts raised by external skeptics",
      "B. Inaccurate predictive algorithmic models",
      "C. A lack of stable, long-term financial backing",
      "D. Rapidly dropping international market prices"
    ],
    answer: "C. A lack of stable, long-term financial backing"
  },
  {
    question: "<strong>Comprehension Passage Reference:</strong><br>...Local agronomists, who once calculated crop yields using archaic heuristics, now rely on predictive algorithmic models...<br><br><strong>Question 5:</strong> What grammatical name is given to the underlined expression <strong>'who once calculated crop yields using archaic heuristics'</strong>?",
    options: [
      "A. Adverbial clause of time",
      "B. Noun phrase in apposition",
      "C. Adjectival (Relative) clause",
      "D. Prepositional phrase modification"
    ],
    answer: "C. Adjectival (Relative) clause"
  },

  // SECTION B: LEXIS AND STRUCTURE (Questions 6 - 25)
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The invigilator insisted that every candidate _________ a valid identification slip before entering the exam hall.",
    options: [
      "A. present",
      "B. presents",
      "C. presented",
      "D. must present"
    ],
    answer: "A. present"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>No sooner _________ entered the science laboratory than the volatile chemical reaction occurred.",
    options: [
      "A. the teacher had",
      "B. had the teacher",
      "C. did the teacher",
      "D. was the teacher"
    ],
    answer: "B. had the teacher"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The principal, as well as the English language instructors, _________ arriving for the state coordination meeting today.",
    options: [
      "A. are",
      "B. is",
      "C. were",
      "D. have been"
    ],
    answer: "B. is"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>If the candidates _________ studied the complex idioms more diligently, they would have passed the test with flying colors yesterday.",
    options: [
      "A. knew",
      "B. have",
      "C. had",
      "D. would have"
    ],
    answer: "C. had"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>Neither the rioting youths nor their community sponsor _________ granted bail by the supreme court judge.",
    options: [
      "A. were",
      "B. are",
      "C. was",
      "D. have been"
    ],
    answer: "C. was"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>It is high time the school administration _________ strict sanctions against examination malpractice.",
    options: [
      "A. enforces",
      "B. enforced",
      "C. should enforce",
      "D. enforce"
    ],
    answer: "B. enforced"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The high cost of procurement was a major constraint _________ our community development layout project.",
    options: [
      "A. on",
      "B. against",
      "C. to",
      "D. with"
    ],
    answer: "C. to"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The judicial panel completely acquitted the suspect _________ any complicity in the payroll fraud.",
    options: [
      "A. off",
      "B. from",
      "C. with",
      "D. of"
    ],
    answer: "D. of"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>Hardworking students are usually completely immune _________ the fear of final competitive evaluations.",
    options: [
      "A. from",
      "B. to",
      "C. against",
      "D. off"
    ],
    answer: "B. to"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The rowdy actions of the protesting labor union workers bordered _________ mutiny.",
    options: [
      "A. on",
      "B. at",
      "C. with",
      "D. to"
    ],
    answer: "A. on"
  },
  {
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word.<br><br>The data researcher's claims were proven to be <u>fallacious</u> after rigorous peer verification.",
    options: [
      "A. Erroneous",
      "B. Authentic",
      "C. Complex",
      "D. Incomprehensible"
    ],
    answer: "A. Erroneous"
  },
  {
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word.<br><br>Mr. Gbadamosi is highly praised because his explanations of complex chemical equations are always <u>lucid</u>.",
    options: [
      "A. Verbose",
      "B. Tedious",
      "C. Clear",
      "D. Advanced"
    ],
    answer: "C. Clear"
  },
  {
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word.<br><br>The local government council had to be highly <u>frugal</u> during the prolonged dry economic season.",
    options: [
      "A. Extravagant",
      "B. Economical",
      "C. Wasteful",
      "D. Generous"
    ],
    answer: "B. Economical"
  },
  {
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word.<br><br>The corporate board made a <u>unanimous</u> decision to upgrade the entire digital portal system.",
    options: [
      "A. Divided",
      "B. Undisputed",
      "C. Temporary",
      "D. Secretive"
    ],
    answer: "B. Undisputed"
  },
  {
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word.<br><br>The new security measures implemented at the border post are exceptionally <u>stringent</u>.",
    options: [
      "A. Flexible",
      "B. Favorable",
      "C. Lax",
      "D. Strict"
    ],
    answer: "D. Strict"
  },
  {
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word.<br><br>The witness gave a highly <u>explicit</u> description of the bank robbery incident to the police.",
    options: [
      "A. Vague",
      "B. Detailed",
      "C. Graphic",
      "D. Long"
    ],
    answer: "A. Vague"
  }, {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The management panel has decided to comply _________ the statutory directives issued by the ministry.",
    options: [
      "A. to",
      "B. by",
      "C. with",
      "D. on"
    ],
    answer: "C. with"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>Scarcely _________ commenced the advanced calculations when the laboratory power grid collapsed.",
    options: [
      "A. did we",
      "B. we had",
      "C. had we",
      "D. have we"
    ],
    answer: "C. had we"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The rowdy actions of the layout squatters bordered _________ trespass.",
    options: [
      "A. on",
      "B. at",
      "C. with",
      "D. to"
    ],
    answer: "A. on"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>I would rather you _________ home immediately after the remedial chemistry session.",
    options: [
      "A. go",
      "B. went",
      "C. should go",
      "D. are going"
    ],
    answer: "B. went"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The team has no choice but to substitute synthetic fertilizers _________ organic compost matrix options.",
    options: [
      "A. with",
      "B. for",
      "C. by",
      "D. to"
    ],
    answer: "B. for"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The compound walls collapsed because they were not structurally fortified _________ flash floods.",
    options: [
      "A. from",
      "B. off",
      "C. against",
      "D. to"
    ],
    answer: "C. against"
  },
  {
    question: "WAEC English: Choose the option that best explains the underlined idiom.<br><br>The accountant was caught <u>cooking the books</u> during the annual external audit.",
    options: [
      "A. Preparing meals in the corporate kitchen",
      "B. Falsifying financial records and sheets",
      "C. Burning obsolete record ledgers",
      "D. Studying late into the midnight hours"
    ],
    answer: "B. Falsifying financial records and sheets"
  },
  {
    question: "WAEC English: Choose the option that best explains the underlined idiom.<br><br> Resonance students passed the highly advanced Further Mathematics mock test <u>with flying colors</u>.",
    options: [
      "A. After drawing several colorful tracking charts",
      "B. By a very narrow and tight margin",
      "C. With exceptional, brilliant results",
      "D. Through pure guessing and luck"
    ],
    answer: "C. With exceptional, brilliant results"
  },
  {
    question: "WAEC English: Choose the option that best explains the underlined idiom.<br><br>The sudden restructuring parameters announced by the board came as a <u>bolt from the blue</u> to the workers.",
    options: [
      "A. An expected piece of news",
      "B. A source of profound joy",
      "C. A complete and sudden surprise",
      "D. A natural climate disaster"
    ],
    answer: "C. A complete and sudden surprise"
  },
  {
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word.<br><br>Her public responses regarding the community integration layout project are usually <u>apathetic</u>.",
    options: [
      "A. Enthusiastic",
      "B. Indifferent",
      "C. Hostile",
      "D. Lazy"
    ],
    answer: "A. Enthusiastic"
  },

  // SECTION B: PHONETICS (ORAL ENGLISH)
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same vowel sound</strong> as the one represented by the underlined letter(s).<br><br>g<u>e</u>t",
    options: [
      "A. gate",
      "B. says",
      "C. pan",
      "D. see"
    ],
    answer: "B. says"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same vowel sound</strong> as the one represented by the underlined letter(s).<br><br>p<u>u</u>t",
    options: [
      "A. rule",
      "B. blood",
      "C. could",
      "D. cut"
    ],
    answer: "C. could"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same vowel sound</strong> as the one represented by the underlined letter(s).<br><br>k<u>ey</u>",
    options: [
      "A. quay",
      "B. play",
      "C. tray",
      "D. high"
    ],
    answer: "A. quay"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same vowel sound</strong> as the one represented by the underlined letter(s).<br><br>b<u>oa</u>t",
    options: [
      "A. bought",
      "B. sew",
      "C. law",
      "D. rot"
    ],
    answer: "B. sew"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same consonant sound</strong> as the one represented by the underlined letter(s).<br><br><u>v</u>ine",
    options: [
      "A. fine",
      "B. of",
      "C. off",
      "D. pan"
    ],
    answer: "B. of"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same consonant sound</strong> as the one represented by the underlined letter(s).<br><br><u>th</u>ink",
    options: [
      "A. those",
      "B. path",
      "C. then",
      "D. target"
    ],
    answer: "B. path"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same consonant sound</strong> as the one represented by the underlined letter(s).<br><br>vi<u>si</u>on",
    options: [
      "A. friction",
      "B. garage",
      "C. session",
      "D. missing"
    ],
    answer: "B. garage"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same consonant sound</strong> as the one represented by the underlined letter(s).<br><br><u>ch</u>aracter",
    options: [
      "A. charter",
      "B. chemist",
      "C. chalet",
      "D. chief"
    ],
    answer: "B. chemist"
  },
  {
    question: "WAEC Oral English: Choose the option that <strong>rhymes</strong> with the given word.<br><br>choir",
    options: [
      "A. core",
      "B. buyer",
      "C. chair",
      "D. share"
    ],
    answer: "B. buyer"
  },
  {
    question: "WAEC Oral English: Choose the option that <strong>rhymes</strong> with the given word.<br><br>suit",
    options: [
      "A. look",
      "B. brute",
      "C. sweat",
      "D. bit"
    ],
    answer: "B. brute"
  },
  {
    question: "WAEC Oral English: Choose the option that has the correct **primary stress pattern** for the given word (capitalized syllables indicate stress).<br><br>democratic",
    options: [
      "A. DE-mo-cra-tic",
      "B. de-MO-cra-tic",
      "C. de-mo-CRA-tic",
      "D. de-mo-cra-TIC"
    ],
    answer: "C. de-mo-CRA-tic"
  },
  {
    question: "WAEC Oral English: Choose the option that has the correct **primary stress pattern** for the given word.<br><br>photographer",
    options: [
      "A. PHO-to-gra-pher",
      "B. pho-TO-gra-pher",
      "C. pho-to-GRA-pher",
      "D. pho-to-gra-PHER"
    ],
    answer: "B. pho-TO-gra-pher"
  },
  {
    question: "WAEC Oral English: Choose the option that has the correct **primary stress pattern** for the given word.<br><br>import (noun)",
    options: [
      "A. IM-port",
      "B. im-PORT",
      "C. Both syllables are stressed equally",
      "D. Neither syllable is stressed"
    ],
    answer: "A. IM-port"
  },
  {
    question: "WAEC Oral English: Choose the option that has the correct **primary stress pattern** for the given word.<br><br>refuse (verb)",
    options: [
      "A. RE-fuse",
      "B. re-FUSE",
      "C. Both syllables are stressed equally",
      "D. Neither syllable is stressed"
    ],
    answer: "B. re-FUSE"
  },
  {
    question: "WAEC Oral English: Choose the option that has the correct **primary stress pattern** for the given word.<br><br>industrial",
    options: [
      "A. IN-dus-tri-al",
      "B. in-DUS-tri-al",
      "C. in-dus-TRI-al",
      "D. in-dus-tri-AL"
    ],
    answer: "B. in-DUS-tri-al"
  },{
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The older politician spoke with absolute confidence as though he _________ the hidden details of the dynamic budget allocation.",
    options: [
      "A. knows",
      "B. knew",
      "C. has known",
      "D. is knowing"
    ],
    answer: "B. knew"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The final text booklets _________ distributed to all candidate centers before the principal arrived with the external monitoring team.",
    options: [
      "A. have been",
      "B. had been",
      "C. are being",
      "D. was"
    ],
    answer: "B. had been"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The young girl takes _________ her grandmother in both her striking physical appearance and her quiet, reserved behavior.",
    options: [
      "A. up",
      "B. off",
      "C. after",
      "D. to"
    ],
    answer: "C. after"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>Hard as the candidates tried, they _________ crack the complex multi-variable coordinate geometry question within the standard timeframe.",
    options: [
      "A. cannot",
      "B. could not",
      "C. might not",
      "D. should not"
    ],
    answer: "B. could not"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The host gave the visiting delegation a clear choice between refreshing herbal tea _________ freshly brewed local coffee.",
    options: [
      "A. or",
      "B. and",
      "C. with",
      "D. alongside"
    ],
    answer: "B. and"
  },
  {
    question: "WAEC English: Choose the option that best explains the underlined idiom.<br><br>The principal told the student to stop beating around the bush and <u>hit the nail on the head</u>.",
    options: [
      "A. Use a hammer safely on the construction site",
      "B. State the exact point directly without unnecessary delays",
      "C. Continue arguing blindly with the administrative panel",
      "D. Confess to a lie before structural punishments are applied"
    ],
    answer: "B. State the exact point directly without unnecessary delays"
  },
  {
    question: "WAEC English: Choose the option that best explains the underlined idiom.<br><br>The structural blueprint adjustments proposed by the young surveyor were taken <u>with a grain of salt</u> by the engineering firm.",
    options: [
      "A. Viewed with healthy skepticism and doubt",
      "B. Accepted completely and implemented instantly",
      "C. Celebrated as an outstanding technical discovery",
      "D. Discarded immediately as a dangerous administrative risk"
    ],
    answer: "A. Viewed with healthy skepticism and doubt"
  },
  {
    question: "WAEC English: Choose the option that best explains the underlined idiom.<br><br>The administrative supervisor urged the structural recovery team to <u>leave no stone unturned</u> in their verification of the missing ledgers.",
    options: [
      "A. Clean the entire storage facility thoroughly",
      "B. Deploy every possible effort, resource, and means",
      "C. Postpone the internal audit indefinitely",
      "D. Halt all active investigation operations immediately"
    ],
    answer: "B. Deploy every possible effort, resource, and means"
  },
  {
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word.<br><br>The witness provided a highly <u>explicit</u> timeline of the commercial fraud operation to the investigative panel.",
    options: [
      "A. Vague",
      "B. Graphic",
      "C. Unambiguous",
      "D. Elaborate"
    ],
    answer: "A. Vague"
  },
  {
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word.<br><br>The old municipal structure was completely <u>demolished</u> by the regional planning agency.",
    options: [
      "A. Erected",
      "B. Inspected",
      "C. Condemned",
      "D. Renovated"
    ],
    answer: "A. Erected"
  },

  // SECTION B: PHONETICS (ORAL ENGLISH)
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same vowel sound</strong> as the one represented by the underlined letter(s).<br><br>s<u>ou</u>l",
    options: [
      "A. foul",
      "B. roll",
      "C. owl",
      "D. wall"
    ],
    answer: "B. roll"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same vowel sound</strong> as the one represented by the underlined letter(s).<br><br>cl<u>e</u>rk",
    options: [
      "A. shark",
      "B. pack",
      "C. search",
      "D. net"
    ],
    answer: "A. shark"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same vowel sound</strong> as the one represented by the underlined letter(s).<br><br>l<u>eo</u>pard",
    options: [
      "A. guard",
      "B. friend",
      "C. blood",
      "D. loop"
    ],
    answer: "B. friend"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same vowel sound</strong> as the one represented by the underlined letter(s).<br><br>pl<u>ai</u>t",
    options: [
      "A. plate",
      "B. cat",
      "C. weight",
      "D. bet"
    ],
    answer: "B. cat"
  },
  {
    question: "WAEC Oral English: Choose the option that contains a <strong>silent letter</strong> in its pronunciation.",
    options: [
      "A. plumber",
      "B. camera",
      "C. practice",
      "D. baseline"
    ],
    answer: "A. plumber"
  },
  {
    question: "WAEC Oral English: Choose the option that contains a <strong>silent letter</strong> in its pronunciation.",
    options: [
      "A. paradigm",
      "B. baseline",
      "C. dynamic",
      "D. target"
    ],
    answer: "A. paradigm"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same consonant sound</strong> as the one represented by the underlined letter(s).<br><br>un<u>c</u>le",
    options: [
      "A. muscle",
      "B. anchor",
      "C. balance",
      "D. cello"
    ],
    answer: "B. anchor"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same consonant sound</strong> as the one represented by the underlined letter(s).<br><br>la<u>ugh</u>",
    options: [
      "A. ghost",
      "B. rough",
      "C. dough",
      "D. plague"
    ],
    answer: "B. rough"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same consonant sound</strong> as the one represented by the underlined letter(s).<br><br><u>ph</u>antom",
    options: [
      "A. paper",
      "B. photograph",
      "C. shepherd",
      "D. map"
    ],
    answer: "B. photograph"
  },
  {
    question: "WAEC Oral English: Choose the option that <strong>rhymes</strong> with the given word.<br><br>gauge",
    options: [
      "A. gouge",
      "B. page",
      "C. mass",
      "D. harsh"
    ],
    answer: "B. page"
  },
  {
    question: "WAEC Oral English: Choose the option that <strong>rhymes</strong> with the given word.<br><br>heir",
    options: [
      "A. air",
      "B. hear",
      "C. tier",
      "D. pure"
    ],
    answer: "A. air"
  },
  {
    question: "WAEC Oral English: In the following question, the capitalized word is **emphatically stressed**. Choose the option to which the sentence provides an appropriate response.<br><br>The candidates completed the CHEMISTRY mock exam.",
    options: [
      "A. Did the instructors complete the chemistry mock exam?",
      "B. Did the candidates fail the chemistry mock exam?",
      "C. Did the candidates complete the Further Mathematics mock exam?",
      "D. Did the candidates complete the chemistry final exam?"
    ],
    answer: "C. Did the candidates complete the Further Mathematics mock exam?"
  },
  {
    question: "WAEC Oral English: In the following question, the capitalized word is **emphatically stressed**. Choose the option to which the sentence provides an appropriate response.<br><br>CHIEF ADESINA bought the advanced tractor yesterday.",
    options: [
      "A. Did Chief Adesina lease the advanced tractor yesterday?",
      "B. Did Chief Adesina buy the advanced harrow yesterday?",
      "C. Did Chief Adesina buy the advanced tractor last week?",
      "D. Did the young agronomist buy the advanced tractor yesterday?"
    ],
    answer: "D. Did the young agronomist buy the advanced tractor yesterday?"
  },
  {
    question: "WAEC Oral English: In the following question, the capitalized word is **emphatically stressed**. Choose the option to which the sentence provides an appropriate response.<br><br>The research team handles dynamic data structures EXACTLY.",
    options: [
      "A. Does the administration team handle dynamic data structures exactly?",
      "B. Does the research team dismiss dynamic data structures exactly?",
      "C. Does the research team handle basic data structures exactly?",
      "D. Does the research team handle dynamic data structures roughly?"
    ],
    answer: "D. Does the research team handle dynamic data structures roughly?"
  },
  {
    question: "WAEC Oral English: In the following question, the capitalized word is **emphatically stressed**. Choose the option to which the sentence provides an appropriate response.<br><br>Mr. Gbadamosi locked the laboratory DOOR.",
    options: [
      "A. Did Mr. Gbadamosi open the laboratory door?",
      "B. Did Mr. Gbadamosi lock the staff room door?",
      "C. Did Mr. Gbadamosi lock the laboratory window?",
      "D. Did the senior prefect lock the laboratory door?"
    ],
    answer: "C. Did Mr. Gbadamosi lock the laboratory window?"
  },{
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The regulatory committee demanded that the laboratory superintendent _________ the structural validation logs before Friday.",
    options: [
      "A. updates",
      "B. update",
      "C. updated",
      "D. must update"
    ],
    answer: "B. update"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>Scarcely _________ posted the structural data metrics when the digital tracking portal crashed completely.",
    options: [
      "A. did the researcher",
      "B. the researcher had",
      "C. had the researcher",
      "D. was the researcher"
    ],
    answer: "C. had the researcher"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The candidate passed the rigorous Advanced Further Mathematics entry exam by dint _________ sheer intellectual perseverance.",
    options: [
      "A. of",
      "B. with",
      "C. through",
      "D. by"
    ],
    answer: "A. of"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The board of management frowned _________ the erratic attendance patterns of the data analysts during the system audit.",
    options: [
      "A. at",
      "B. on",
      "C. upon",
      "D. with"
    ],
    answer: "C. upon"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The structural foundations of the old municipal hall were found to be completely deficient _________ steel reinforcement rods.",
    options: [
      "A. with",
      "B. in",
      "C. of",
      "D. from"
    ],
    answer: "B. in"
  },
  {
    question: "WAEC English: Choose the option that best explains the underlined idiom.<br><br>The legal team spent weeks trying to locate the missing documents, but they were ultimately <u>at sea</u>.",
    options: [
      "A. Traveling across international waters for maritime research",
      "B. Completely confused and unable to find a clear solution",
      "C. Confident that the corporate records were securely backed up",
      "D. Working inside an offshore administrative branch office"
    ],
    answer: "B. Completely confused and unable to find a clear solution"
  },
  {
    question: "WAEC English: Choose the option that best explains the underlined idiom.<br><br>The sudden announcement of an impromptu inspection from the ministry threw the center coordinators <u>off their balance</u>.",
    options: [
      "A. Caused them to physically slip on the laboratory floor",
      "B. Induced a state of deep economic financial strain",
      "C. Flustered, disconcerted, and caught them unprepared",
      "D. Forced them to cancel the academic session entirely"
    ],
    answer: "C. Flustered, disconcerted, and caught them unprepared"
  },
  {
    question: "WAEC English: Choose the option that best explains the underlined idiom.<br><br>The persistent rumors regarding the leak of the final examination booklet should be taken <u>with a pinch of salt</u>.",
    options: [
      "A. Investigated with an aggressive and strict security layout",
      "B. Accepted completely as absolute, verified truth",
      "C. Regarded with profound skepticism, doubt, and caution",
      "D. Published immediately across national mass media channels"
    ],
    answer: "C. Regarded with profound skepticism, doubt, and caution"
  },
  {
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word.<br><br>The dynamic coordinator gave a highly <u>cogent</u> presentation that convinced the school board to upgrade the laboratory equipment.",
    options: [
      "A. Compelling",
      "B. Lengthy",
      "C. Ambiguous",
      "D. Verbose"
    ],
    answer: "A. Compelling"
  },
  {
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word.<br><br>The candidate presented several <u>spurious</u> certificates to the evaluation panel during the recruitment process.",
    options: [
      "A. Fraudulent",
      "B. Genuine",
      "C. Outdated",
      "D. Decayed"
    ],
    answer: "B. Genuine"
  },

  // SECTION B: PHONETICS (ORAL ENGLISH)
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same vowel sound</strong> as the one represented by the underlined letter(s).<br><br>pl<u>ea</u>sant",
    options: [
      "A. pleasantry",
      "B. region",
      "C. clean",
      "D. yield"
    ],
    answer: "A. pleasantry"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same vowel sound</strong> as the one represented by the underlined letter(s).<br><br>b<u>u</u>ry",
    options: [
      "A. jury",
      "B. berry",
      "C. fury",
      "D. busy"
    ],
    answer: "B. berry"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same vowel sound</strong> as the one represented by the underlined letter(s).<br><br>h<u>ea</u>rt",
    options: [
      "A. shirt",
      "B. port",
      "C. blast",
      "D. herd"
    ],
    answer: "C. blast"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same vowel sound</strong> as the one represented by the underlined letter(s).<br><br>t<u>ou</u>r",
    options: [
      "A. pure",
      "B. sour",
      "C. four",
      "D. power"
    ],
    answer: "A. pure"
  },
  {
    question: "WAEC Oral English: Choose the option that contains a **silent letter** in its standard pronunciation.",
    options: [
      "A. subtle",
      "B. standard",
      "C. system",
      "D. status"
    ],
    answer: "A. subtle"
  },
  {
    question: "WAEC Oral English: Choose the option that contains a **silent letter** in its standard pronunciation.",
    options: [
      "A. hyperbole",
      "B. balance",
      "C. fatigue",
      "D. rendezvous"
    ],
    answer: "D. rendezvous"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same consonant sound</strong> as the one represented by the underlined letter(s).<br><br><u>s</u>ugar",
    options: [
      "A. structural",
      "B. machine",
      "C. baseline",
      "D. systematic"
    ],
    answer: "B. machine"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same consonant sound</strong> as the one represented by the underlined letter(s).<br><br>exhi<u>b</u>ition",
    options: [
      "A. abstract",
      "B. thumb",
      "C. doubt",
      "D. subtle"
    ],
    answer: "A. abstract"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same consonant sound</strong> as the one represented by the underlined letter(s).<br><br>monar<u>ch</u>",
    options: [
      "A. church",
      "B. unique",
      "C. match",
      "D. champagne"
    ],
    answer: "B. unique"
  },
  {
    question: "WAEC Oral English: Choose the option that <strong>rhymes</strong> with the given word.<br><br>comb",
    options: [
      "A. tomb",
      "B. roam",
      "C. bomb",
      "D. lamb"
    ],
    answer: "B. roam"
  },
  {
    question: "WAEC Oral English: Choose the option that <strong>rhymes</strong> with the given word.<br><br>rough",
    options: [
      "A. cough",
      "B. cuff",
      "C. dough",
      "D. bough"
    ],
    answer: "B. cuff"
  },
  {
    question: "WAEC Oral English: In the following question, the capitalized word is **emphatically stressed**. Choose the option to which the sentence provides an appropriate response.<br><br>The agronomist extracted the data via REDUCE.",
    options: [
      "A. Did the accountant extract the data via reduce?",
      "B. Did the agronomist archive the data via reduce?",
      "C. Did the agronomist extract the layout via reduce?",
      "D. Did the agronomist extract the data via Excel?"
    ],
    answer: "D. Did the agronomist extract the data via Excel?"
  },
  {
    question: "WAEC Oral English: In the following question, the capitalized word is **emphatically stressed**. Choose the option to which the sentence provides an appropriate response.<br><br>Mr. Gbadamosi bought the ADVANCED microscope yesterday.",
    options: [
      "A. Did Mr. Gbadamosi sell the advanced microscope yesterday?",
      "B. Did Mr. Gbadamosi buy the manual microscope yesterday?",
      "C. Did Mr. Gbadamosi buy the advanced calculator yesterday?",
      "D. Did the senior prefect buy the advanced microscope yesterday?"
    ],
    answer: "B. Did Mr. Gbadamosi buy the manual microscope yesterday?"
  },
  {
    question: "WAEC Oral English: In the following question, the capitalized word is **emphatically stressed**. Choose the option to which the sentence provides an appropriate response.<br><br>The candidate resolved the calculus problem IN TEN MINUTES.",
    options: [
      "A. Did the candidate resolve the trigonometry problem in ten minutes?",
      "B. Did the invigilator resolve the calculus problem in ten minutes?",
      "C. Did the candidate resolve the calculus problem in two hours?",
      "D. Am sure adam abdullah cannot solve does calculus quesions but he skipped  the calculus problem in ten minutes?"
    ],
    answer: "C. Did the candidate resolve the calculus problem in two hours?"
  }, {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The candidate barely had enough time to review the advanced calculus calculations, _________?",
    options: [
      "A. hadn't he",
      "B. had he",
      "C. didn't he",
      "D. did he"
    ],
    answer: "B. had he"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>Seldom _________ such a highly volatile chemical reaction take place under standard room temperature parameters.",
    options: [
      "A. does",
      "B. did",
      "C. has",
      "D. is"
    ],
    answer: "A. does"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The agricultural extension team found it completely impossible to adjust _________ the newly introduced regional cultivation layout.",
    options: [
      "A. with",
      "B. to",
      "C. for",
      "D. on"
    ],
    answer: "B. to"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The structural pillars of the old municipal hall have completely given _________ under the immense weight of the concrete roof.",
    options: [
      "A. up",
      "B. off",
      "C. away",
      "D. way"
    ],
    answer: "D. way"
  },
  {
    question: "WAEC English: Choose the option that best fills the blank space.<br><br>The laboratory supervisor is highly proficient _________ troubleshooting erratic database errors during system verification audits.",
    options: [
      "A. at",
      "B. in",
      "C. with",
      "D. for"
    ],
    answer: "B. in"
  },
  {
    question: "WAEC English: Choose the option that best explains the underlined idiom.<br><br>When asked to explain the sudden deficit in the farm budget, the young accountant was completely <u>at his wits' end</u>.",
    options: [
      "A. Ready to present a highly detailed financial report",
      "B. Completely overwhelmed and at a total loss for what to do",
      "C. Confident that the system records were securely archived",
      "D. Demanding a comprehensive external audit of the portal"
    ],
    answer: "B. Completely overwhelmed and at a total loss for what to do"
  },
  {
    question: "WAEC English: Choose the option that best explains the underlined idiom.<br><br>The sudden announcement of an unannounced monitoring inspection from the ministry effectively <u>stole the coordinator's thunder</u>.",
    options: [
      "A. Destroyed the laboratory's primary electronic power grid",
      "B. Spoiled his plans by preempting his own surprise presentation",
      "C. Caused a state of profound financial strain on the center",
      "D. Forced the academic panel to cancel the mock session"
    ],
    answer: "B. Spoiled his plans by preempting his own surprise presentation"
  },
  {
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word.<br><br>The board praised the researcher's theories because they were supported by clear, <u>empirical</u> data.",
    options: [
      "A. Observational",
      "B. Theoretical",
      "C. Hypothetical",
      "D. Illogical"
    ],
    answer: "A. Observational"
  },
  {
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word.<br><br>The witness provided a highly <u>coherent</u> timeline of the commercial fraud operation to the supreme court panel.",
    options: [
      "A. Organized",
      "B. Lucid",
      "C. Inconsistent",
      "D. Explicit"
    ],
    answer: "C. Inconsistent"
  },
  {
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word.<br><br>The agronomist noted that the coastal soil structure was exceptionally <u>permeable</u> to chemical fluids.",
    options: [
      "A. Porous",
      "B. Impervious",
      "C. Soluble",
      "D. Unstable"
    ],
    answer: "B. Impervious"
  },

  // SECTION B: PHONETICS (ORAL ENGLISH)
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same vowel sound</strong> as the one represented by the underlined letter(s).<br><br>f<u>oo</u>l",
    options: [
      "A. full",
      "B. rule",
      "C. bull",
      "D. look"
    ],
    answer: "B. rule"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same vowel sound</strong> as the one represented by the underlined letter(s).<br><br>h<u>ea</u>rd",
    options: [
      "A. heart",
      "B. bird",
      "C. beard",
      "D. air"
    ],
    answer: "B. bird"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same vowel sound</strong> as the one represented by the underlined letter(s).<br><br>p<u>a</u>st",
    options: [
      "A. glass",
      "B. pack",
      "C. safe",
      "D. watch"
    ],
    answer: "A. glass"
  },
  {
    question: "WAEC Oral English: Choose the option that contains a **silent letter** in its standard pronunciation.",
    options: [
      "A. whistle",
      "B. status",
      "C. system",
      "D. standard"
    ],
    answer: "A. whistle"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same consonant sound</strong> as the one represented by the underlined letter(s).<br><br><u>ph</u>ysics",
    options: [
      "A. paper",
      "B. laugh",
      "C. shepherd",
      "D. structural"
    ],
    answer: "B. laugh"
  },
  {
    question: "WAEC Oral English: Choose the option that has the <strong>same consonant sound</strong> as the one represented by the underlined letter(s).<br><br>ma<u>ch</u>ine",
    options: [
      "A. church",
      "B. chef",
      "C. chemist",
      "D. character"
    ],
    answer: "B. chef"
  },
  {
    question: "WAEC Oral English: Choose the option that <strong>rhymes</strong> with the given word.<br><br>break",
    options: [
      "A. streak",
      "B. steak",
      "C. bleak",
      "D. brick"
    ],
    answer: "B. steak"
  },
  {
    question: "WAEC Oral English: Choose the option that <strong>rhymes</strong> with the given word.<br><br>sew",
    options: [
      "A. few",
      "B. grow",
      "C. blue",
      "D. cow"
    ],
    answer: "B. grow"
  },
  {
    question: "WAEC Oral English: Choose the option that has the correct **primary stress pattern** for the given word (capitalized syllables indicate stress).<br><br>administrative",
    options: [
      "A. AD-mi-nis-tra-tive",
      "B. ad-MI-nis-tra-tive",
      "C. ad-mi-nis-TRA-tive",
      "D. ad-mi-nis-tra-TIVE"
    ],
    answer: "B. ad-MI-nis-tra-tive"
  },
  {
    question: "WAEC Oral English: Choose the option that has the correct **primary stress pattern** for the given word.<br><br>examination",
    options: [
      "A. ex-A-mi-na-tion",
      "B. ex-a-MI-na-tion",
      "C. ex-a-mi-NA-tion",
      "D. ex-a-mi-na-TION"
    ],
    answer: "C. ex-a-mi-NA-tion"
  },
  {
    question: "WAEC Oral English: In the following question, the capitalized word is **emphatically stressed**. Choose the option to which the sentence provides an appropriate response.<br><br>The team resolved the EXPERIMENTAL data quickly.",
    options: [
      "A. Did the administrators resolve the experimental data quickly?",
      "B. Did the team archive the experimental data quickly?",
      "C. Did the team resolve the theoretical data quickly?",
      "D. Did the team resolve the experimental data slowly?"
    ],
    answer: "C. Did the team resolve the theoretical data quickly?"
  },
  {
    question: "WAEC Oral English: In the following question, the capitalized word is **emphatically stressed**. Choose the option to which the sentence provides an appropriate response.<br><br>MR. GBADAMOSI locked the laboratory chemistry cabinet.",
    options: [
      "A. Did Mr. Gbadamosi open the laboratory chemistry cabinet?",
      "B. Did Mr. Gbadamosi lock the staff room chemistry cabinet?",
      "C. Did Mr. Gbadamosi lock the laboratory biology cabinet?",
      "D. Did the senior prefect lock the laboratory chemistry cabinet?"
    ],
    answer: "D. Did the senior prefect lock the laboratory chemistry cabinet?"
  },
  {
    question: "WAEC Oral English: In the following question, the capitalized word is **emphatically stressed**. Choose the option to which the sentence provides an appropriate response.<br><br>The candidate completed the Further Mathematics exam YESTERDAY.",
    options: [
      "A. Did the abdullah fail the Waec Further Mathematics exam yesterday?",
      "B. Did the candidate complete the General Mathematics exam yesterday?",
      "C. Did the candidate complete the Further Mathematics exam last week?",
      "D. Did the invigilator complete the Further Mathematics exam yesterday?"
    ],
    answer: "C. Did the candidate complete the Further Mathematics exam last week?"
  },
 
{
    question: "WAEC English: Fill the blank. The suspect denied ______ the money from the cash register.",
    options: ["A. to steal", "B. stealing", "C. stolen", "D. having to steal"],
    answer: "B. stealing"
},
{
    question: "WAEC English: Fill the blank. If I ______ his phone number, I would have called him yesterday.",
    options: ["A. knew", "B. know", "C. had known", "D. have known"],
    answer: "C. had known"
},
{
    question: "WAEC English: Fill the blank. Neither the students nor their form teacher _____ present at the briefing.",
    options: ["A. was", "B. were", "C. are", "D. have been"],
    answer: "A. was"
},
{
    question: "WAEC English: Fill the blank. The food was shared _________ the two rival communities.",
    options: ["A. between", "B. among", "C. amidst", "D. within"],
    answer: "A. between"
},
{
    question: "WAEC English: Fill the blank. I have lived in Ibadan _________ ten years now.",
    options: ["A. since", "B. for", "C. during", "D. ago"],
    answer: "B. for"
},
{
    question: "WAEC English: Fill the blank. He didn't pass the final text, _________?",
    options: ["A. did he", "B. didn't he", "C. is it", "D. wasn't it"],
    answer: "A. did he"
},
{
    question: "WAEC English: Fill the blank. The luxury bus drove _________ the tunnel at high speed.",
    options: ["A. across", "B. through", "C. along", "D. over"],
    answer: "B. through"
},
{
    question: "WAEC English: Fill the blank. Emeka is much taller than _________.",
    options: ["A. me", "B. I am", "C. myself", "D. I"],
    answer: "B. I am"
}
,
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The manager's decision to close down the branch is <u>irreversible</u>.",
    options: ["A. Inalterable", "B. Defective", "C. Temporary", "D. Acceptable"],
    answer: "A. Inalterable"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The general offered a <u>lucrative</u> contract to the construction company.",
    options: ["A. Profitable", "B. Risky", "C. Dangerous", "D. Cheap"],
    answer: "A. Profitable"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The local community has been warned to remain <u>vigilant</u> due to recent security alerts.",
    options: ["A. Watchful", "B. Careless", "C. Hostile", "D. Cowardly"],
    answer: "A. Watchful"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The classroom conditions were so <u>appalling</u> that the parents complained to Mr. Gbadamosi.",
    options: ["A. Shocking", "B. Exciting", "C. Normal", "D. Wonderful"],
    answer: "A. Shocking"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. Her explanation of the complex chemistry equation was <u>lucid</u>.",
    options: ["A. Clear", "B. Confusing", "C. Outdated", "D. Complicated"],
    answer: "A. Clear"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The old king's story was filled with <u>ambiguous</u> phrases.",
    options: ["A. Unclear", "B. Entertaining", "C. True", "D. Instructive"],
    answer: "A. Unclear"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The young boy was <u>reprimanded</u> by his father for coming home late.",
    options: ["A. Scolded", "B. Praised", "C. Beaten", "D. Rewarded"],
    answer: "A. Scolded"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The dynamic youth leader gave an <u>impromptu</u> speech at the assembly.",
    options: ["A. Unrehearsed", "B. Long", "C. Prepared", "D. Dynamic"],
    answer: "A. Unrehearsed"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The team made a <u>feeble</u> attempt to equalize before the match ended.",
    options: ["A. Weak", "B. Strong", "C. Quick", "D. Intentional"],
    answer: "A. Weak"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. We were completely astonished by his <u>audacity</u> during the debate.",
    options: ["A. Boldness", "B. Politeness", "C. Fearfulness", "D. Silence"],
    answer: "A. Boldness"
}
,
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. To succeed in modern farming, you must use <u>fertilizers</u>.",
    options: ["A. Natural nutrients", "B. Chemicals", "C. Pesticides", "D. Soil degradation factors"],
    answer: "A. Natural nutrients"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The new law will <u>curtail</u> the powers of local union groups.",
    options: ["A. Extend", "B. Limit", "C. Cancel", "D. Evaluate"],
    answer: "A. Extend"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The candidate was disqualified for presenting <u>spurious</u> documents to the panel.",
    options: ["A. Genuine", "B. Fake", "C. Incomplete", "D. Outdated"],
    answer: "A. Genuine"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. Mr. Gbadamosi praised the student for being highly <u>diligent</u> in his studies.",
    options: ["A. Lazy", "B. Clever", "C. Careless", "D. Ignorant"],
    answer: "A. Lazy"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The economy has been in a <u>depressed</u> state for over two consecutive quarters.",
    options: ["A. Booming", "B. Falling", "C. Stable", "D. Weakening"],
    answer: "A. Booming"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The old mansion looked completely <u>deserted</u> at midnight.",
    options: ["A. Occupied", "B. Empty", "C. Ruined", "D. Cleaned"],
    answer: "A. Occupied"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. His approach to handling critical public crises is usually <u>rigid</u>.",
    options: ["A. Flexible", "B. Firm", "C. Unchanging", "D. Complex"],
    answer: "A. Flexible"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The local river is completely <u>turbid</u> after the heavy downpour.",
    options: ["A. Clear", "B. Muddy", "C. Deep", "D. Poisonous"],
    answer: "A. Clear"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The general assembly voted to <u>ratify</u> the new constitution amendments.",
    options: ["A. Reject", "B. Support", "C. Sign", "D. Delay"],
    answer: "A. Reject"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. Her public statements always sound so <u>arrogant</u>.",
    options: ["A. Humble", "B. Proud", "C. Loud", "D. Intelligent"],
    answer: "A. Humble"
}
,
{
    question: "WAEC English: Choose the option that best explains the underlined IDIOM. The operations manager asked us to <u>call it a day</u> after working for ten hours straight.",
    options: ["A. Stop working", "B. Take a quick break", "C. Start a new shift", "D. Check the time"],
    answer: "A. Stop working"
},
{
    question: "WAEC English: Choose the option that best explains the underlined IDIOM. When it came to explaining where the missing cash went, the suspect was completely <u>at sea</u>.",
    options: ["A. Confused", "B. Traveling by water", "C. Happy", "D. Confident"],
    answer: "A. Confused"
},
{
    question: "WAEC English: Choose the option that best explains the underlined IDIOM. The sudden cancellation of the exam came as a <u>bolt from the blue</u> to Resonance students.",
    options: ["A. Complete surprise", "B. Expected news", "C. Source of joy", "D. Natural disaster"],
    answer: "A. Complete surprise"
},
{
    question: "WAEC English: Choose the option that best explains the underlined IDIOM. The brothers have been <u>at daggers drawn</u> ever since they inherited the family land.",
    options: ["A. Fighting or in extreme conflict", "B. Working as blacksmiths", "C. Playing games", "D. Living in peace"],
    answer: "A. Fighting or in extreme conflict"
},
{
    question: "WAEC English: Choose the option that best explains the underlined IDIOM. The principal told the student to stop beating around the bush and <u>hit the nail on the head</u>.",
    options: ["A. State the exact point directly", "B. Use a hammer safely", "C. Keep arguing", "D. Tell a lie"],
    answer: "A. State the exact point directly"
},
{
    question: "WAEC English: Choose the option that best explains the underlined IDIOM. The local politician's promises should always be taken <u>with a grain of salt</u>.",
    options: ["A. Doubted or viewed with skepticism", "B. Accepted completely", "C. Eaten with food", "D. Praised highly"],
    answer: "A. Doubted or viewed with skepticism"
},
{
    question: "WAEC English: Choose the option that best explains the underlined IDIOM. She managed to pass the advanced further mathematics mock test <u>by the skin of her teeth</u>.",
    options: ["A. Narrowly or with barely any margin", "B. Excellently", "C. Through cheating", "D. Without studying"],
    answer: "A. Narrowly or with barely any margin"
},

{
    question: "WAEC English: Fill the blank. The economic summit was postponed _________ lack of adequate financial support.",
    options: ["A. owing to", "B. due for", "C. because", "D. as a result"],
    answer: "A. owing to"
},
{
    question: "WAEC English: Fill the blank. No sooner ______ entered the laboratory than the explosive chemical reaction took place.",
    options: ["A. had the teacher", "B. the teacher had", "C. did the teacher", "D. was the teacher"],
    answer: "A. had the teacher"
},
{
    question: "WAEC English: Fill the blank. The guidelines require that every candidate ______ a valid identification slip before entering the hall.",
    options: ["A. present", "B. presents", "C. presented", "D. must present"],
    answer: "A. present"
},
{
    question: "WAEC English: Fill the blank. The young girl takes _________ her grandmother in both appearance and quiet behavior.",
    options: ["A. after", "B. to", "C. off", "D. up"],
    answer: "A. after"
},
{
    question: "WAEC English: Fill the blank. I have been expecting the courier delivery truck to arrive _________ 8:00 AM this morning.",
    options: ["A. since", "B. for", "C. by", "D. from"],
    answer: "A. since"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The defense lawyer gave a <u>compelling</u> argument that convinced the jury.",
    options: ["A. Convincing", "B. Weak", "C. Boring", "D. Lengthy"],
    answer: "A. Convincing"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The academic council decided to <u>defer</u> the final decision until the next session.",
    options: ["A. Postpone", "B. Cancel", "C. Fast-track", "D. Oppose"],
    answer: "A. Postpone"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The local community has a <u>profound</u> respect for the elderly chief.",
    options: ["A. Deep", "B. Superficial", "C. Minor", "D. Temporary"],
    answer: "A. Deep"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. Her presentation on organic molecules was highly <u>articulate</u>.",
    options: ["A. Well-expressed", "B. Confusing", "C. Lengthy", "D. Unrehearsed"],
    answer: "A. Well-expressed"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The security agency uncovered a <u>sinister</u> plot to disrupt the state elections.",
    options: ["A. Evil", "B. Creative", "C. Public", "D. Accidental"],
    answer: "A. Evil"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The structural pillars look incredibly <u>robust</u> despite being built decades ago.",
    options: ["A. Fragile", "B. Strong", "C. Heavy", "D. Expensive"],
    answer: "A. Fragile"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. His general response to community development projects is usually <u>apathetic</u>.",
    options: ["A. Enthusiastic", "B. Indifferent", "C. Hostile", "D. Lazy"],
    answer: "A. Enthusiastic"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The witness gave a highly <u>explicit</u> description of the incident to the police.",
    options: ["A. Vague", "B. Clear", "C. Shocking", "D. Detailed"],
    answer: "A. Vague"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The manager was highly praised for his <u>impartial</u> judgment during the staff dispute.",
    options: ["A. Biased", "B. Fair", "C. Strict", "D. Indifferent"],
    answer: "A. Biased"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The newly introduced software interface is quite <u>intricate</u>.",
    options: ["A. Simple", "B. Complex", "C. Outdated", "D. Fast"],
    answer: "A. Simple"
},
{
    question: "WAEC English: Choose the option that best explains the underlined IDIOM. The operations supervisor asked us to <u>leave no stone unturned</u> in our search for the missing document.",
    options: ["A. Use every possible effort and means", "B. Clean up the entire storage area", "C. Postpone the investigation until tomorrow", "D. Stop searching completely"],
    answer: "A. Use every possible effort and means"
},
{
    question: "WAEC English: Choose the option that best explains the underlined IDIOM. The young accountant was caught <u>cooking the books</u> during the annual tax audit.",
    options: ["A. Falsifying financial records", "B. Preparing food in the office kitchen", "C. Organizing library reading materials", "D. Studying late into the midnight hours"],
    answer: "A. Falsifying financial records"
},
{
    question: "WAEC English: Choose the option that best explains the underlined IDIOM. She managed to pass the advanced further mathematics entry text <u>with flying colors</u>.",
    options: ["A. With excellent results", "B. By a very narrow margin", "C. Through luck and guessing", "D. After drawing several colorful charts"],
    answer: "A. With excellent results"
},
{
    question: "WAEC English: Choose the option that best explains the underlined IDIOM. The principal told us to stop talking about past arguments and <u>let bygones be bygones</u>.",
    options: ["A. Forgive and forget past differences", "B. Continue investigating previous errors", "C. Write a comprehensive historical report", "D. Punish the past offenders severely"],
    answer: "A. Forgive and forget past differences"
},
{
    question: "WAEC English: Choose the option that best explains the underlined IDIOM. The new laboratory equipment cost the academy <u>an arm and a leg</u>.",
    options: ["A. An extremely large amount of money", "B. A minor administrative expense", "C. Physical injuries during installation", "D. A special discount price tier"],
    answer: "A. An extremely large amount of money"
},// Copy and paste these into your questionBank.WAEC_English array inside app.js
{
    question: "WAEC English: Fill the blank. The judge had no choice but to acquit the suspect _________ any complicity in the fraud.",
    options: ["A. of", "B. from", "C. off", "D. with"],
    answer: "A. of"
},
{
    question: "WAEC English: Fill the blank. The rowdy actions of the protesting youths bordered _________ treason.",
    options: ["A. on", "B. with", "C. at", "D. to"],
    answer: "A. on"
},
{
    question: "WAEC English: Fill the blank. Hardworking students are always immune _________ the fear of final examinations.",
    options: ["A. to", "B. from", "C. against", "D. with"],
    answer: "A. to"
},
{
    question: "WAEC English: Fill the blank. The state government has decided to comply _________ the ruling of the supreme court.",
    options: ["A. with", "B. to", "C. by", "D. on"],
    answer: "A. with"
},
{
    question: "WAEC English: Fill the blank. Our science teacher is highly proficient _________ explaining chemical bonding equations.",
    options: ["A. at", "B. in", "C. with", "D. for"],
    answer: "B. in"
},
{
    question: "WAEC English: Fill the blank. He was completely absorbed _________ his further mathematics practice problem when I walked in.",
    options: ["A. in", "B. with", "C. at", "D. by"],
    answer: "A. in"
},
{
    question: "WAEC English: Fill the blank. The school board frowned _________ the poor performance of students in the mock test.",
    options: ["A. at", "B. on", "C. upon", "D. with"],
    answer: "C. upon"
},
{
    question: "WAEC English: Fill the blank. You cannot substitute quality education _________ cheap, short-term alternatives.",
    options: ["A. for", "B. with", "C. by", "D. to"],
    answer: "A. for"
},
{
    question: "WAEC English: Fill the blank. The continuous rainfall was a major constraint _________ our community development layout project.",
    options: ["A. on", "B. to", "C. with", "D. against"],
    answer: "B. to"
},
{
    question: "WAEC English: Fill the blank. The compound wall collapsed because it was not structurally fortified _________ heavy winds.",
    options: ["A. against", "B. from", "C. off", "D. to"],
    answer: "A. against"
},
{
    question: "WAEC English: Fill the blank. Scarcely ______ started the experiment when the laboratory power supply went off.",
    options: ["A. had we", "B. we had", "C. did we", "D. have we"],
    answer: "A. had we"
},
{
    question: "WAEC English: Fill the blank. Hard as the candidates tried, they ______ solve the complex geometry question.",
    options: ["A. could not", "B. cannot", "C. might not", "D. should not"],
    answer: "A. could not"
},
{
    question: "WAEC English: Fill the blank. It is high time the senior prefect ______ the school rules strictly.",
    options: ["A. enforced", "B. enforces", "C. should enforce", "D. enforce"],
    answer: "A. enforced"
},
{
    question: "WAEC English: Fill the blank. The suspect was seen ______ the fence just before the alarm went off.",
    options: ["A. scaling", "B. scale", "C. scaled", "D. having scaled"],
    answer: "A. scaling"
},
{
    question: "WAEC English: Fill the blank. I would rather you ______ home immediately after the remedial class.",
    options: ["A. went", "B. go", "C. should go", "D. are going"],
    answer: "A. went"
},
{
    question: "WAEC English: Fill the blank. The host gave us a choice between tea _____ coffee.",
    options: ["A. and", "B. or", "C. with", "D. alongside"],
    answer: "A. and"
},
{
    question: "WAEC English: Fill the blank. The older politician spoke as though he ______ the absolute truth about the budget.",
    options: ["A. knew", "B. knows", "C. has known", "D. is knowing"],
    answer: "A. knew"
},
{
    question: "WAEC English: Fill the blank. To excel in the debate, the student needs to be ______ than her counterpart.",
    options: ["A. more persuasive", "B. persuasive", "C. most persuasive", "D. much persuasive"],
    answer: "A. more persuasive"
},
{
    question: "WAEC English: Fill the blank. The heavy truck moved ______ slow speeds up the steep hill.",
    options: ["A. at", "B. with", "C. by", "D. in"],
    answer: "A. at"
},
{
    question: "WAEC English: Fill the blank. The test booklets ______ distributed before the principal arrived.",
    options: ["A. had been", "B. have been", "C. was", "D. are being"],
    answer: "A. had been"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The researcher's theories were proven to be <u>fallacious</u> after verification.",
    options: ["A. Erroneous", "B. Accurate", "C. Complex", "D. Truthful"],
    answer: "A. Erroneous"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The sudden downpour caused <u>chaos</u> at the open-air venue.",
    options: ["A. Confusion", "B. Order", "C. Excitement", "D. Silence"],
    answer: "A. Confusion"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The teacher's opening remarks were highly <u>concise</u>.",
    options: ["A. Brief", "B. Boring", "C. Lengthy", "D. Confusing"],
    answer: "A. Brief"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The management was highly <u>frugal</u> during the dry economic season.",
    options: ["A. Economical", "B. Extravagant", "C. Wasteful", "D. Generous"],
    answer: "A. Economical"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The old text was completely <u>illegible</u> due to water stains.",
    options: ["A. Unreadable", "B. Complex", "C. Hidden", "D. Clear"],
    answer: "A. Unreadable"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The board made an <u>unanimous</u> decision to upgrade the portal system.",
    options: ["A. Undisputed", "B. Divided", "C. Temporary", "D. Slow"],
    answer: "A. Undisputed"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The company's new terms of service are highly <u>stringent</u>.",
    options: ["A. Strict", "B. Flexible", "C. Unclear", "D. Favorable"],
    answer: "A. Strict"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The community chief has an <u>affable</u> personality that appeals to everyone.",
    options: ["A. Friendly", "B. Hostile", "C. Proud", "D. Quiet"],
    answer: "A. Friendly"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The military base was heavily <u>fortified</u> against any potential attack.",
    options: ["A. Strengthened", "B. Abandoned", "C. Opened", "D. Cleaned"],
    answer: "A. Strengthened"
},
{
    question: "WAEC English: Choose the option NEAREST IN MEANING to the underlined word. The dynamic lecturer gave a highly <u>vivid</u> analysis of structural engineering.",
    options: ["A. Clear", "B. Boring", "C. Brief", "D. Confusing"],
    answer: "A. Clear"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The actions of the young student leader were highly <u>laudable</u>.",
    options: ["A. Blameworthy", "B. Praiseworthy", "C. Creative", "D. Dynamic"],
    answer: "A. Blameworthy"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The dark clouds made the evening view look completely <u>gloomy</u>.",
    options: ["A. Bright", "B. Dark", "C. Cold", "D. Empty"],
    answer: "A. Bright"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. He gave a highly <u>biased</u> assessment of the match performance.",
    options: ["A. Objective", "B. Partial", "C. Unfair", "D. Hostile"],
    answer: "A. Objective"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The economic growth rate remained completely <u>stagnant</u> for years.",
    options: ["A. Progressive", "B. Still", "C. Falling", "D. Constant"],
    answer: "A. Progressive"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The terms of the contract were intentionally made <u>obscure</u>.",
    options: ["A. Explicit", "B. Hidden", "C. Vague", "D. Complex"],
    answer: "A. Explicit"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. Her behavior during the public crisis was highly <u>erratic</u>.",
    options: ["A. Consistent", "B. Unpredictable", "C. Strange", "D. Quick"],
    answer: "A. Consistent"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The initial reports proved that the threat was completely <u>negligible</u>.",
    options: ["A. Significant", "B. Minor", "C. False", "D. Accidental"],
    answer: "A. Significant"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The management decided to <u>terminate</u> the temporary appointment.",
    options: ["A. Renew", "B. Stop", "C. Delay", "D. Evaluate"],
    answer: "A. Renew"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The local climate is known to be highly <u>hospitable</u> to new crops.",
    options: ["A. Adverse", "B. Favorable", "C. Normal", "D. Warm"],
    answer: "A. Adverse"
},
{
    question: "WAEC English: Choose the option OPPOSITE IN MEANING to the underlined word. The old structure was completely <u>demolished</u> by the agency.",
    options: ["A. Erected", "B. Ruined", "C. Inspected", "D. Cleared"],
    answer: "A. Erected"
}



        

    ],
Chemistry:[{
    question: "WAEC Chemistry: Which of the following laws states that the volume of a fixed mass of gas is inversely proportional to its pressure at constant temperature?",
    options: ["A. Charles's Law", "B. Boyle's Law", "C. Graham's Law", "D. Gay-Lussac's Law"],
    answer: "B. Boyle's Law"
},{
    question: "WAEC Chemistry: The thermodynamic parameter that must always be negative for an industrial chemical reaction to be completely spontaneous at constant temperature and pressure is the change in:",
    options: [
      "A. Enthalpy (ΔH)",
      "B. Entropy (ΔS)",
      "C. Gibbs Free Energy (ΔG)",
      "D. Internal Energy (ΔU)"
    ],
    answer: "C. Gibbs Free Energy (ΔG)"
  },
  {
    question: "WAEC Chemistry: According to the molecular orbital theory and electron pair repulsion, what is the exact geometric shape and bond angle of a hydronium ion (H₃O⁺)?",
    options: [
      "A. Tetrahedral, 109.5°",
      "B. Trigonal pyramidal, 107°",
      "C. Trigonal planar, 120°",
      "D. Linear, 180°"
    ],
    answer: "B. Trigonal pyramidal, 107°"
  },
  {
    question: "WAEC Chemistry: Calculate the mass of Copper deposited at the cathode when a constant current of 4.0 Amperes is passed through an aqueous solution of CuSO₄ for exactly 4,825 seconds. [Cu = 64, 1 Faraday = 96,500 C]",
    options: [
      "A. 6.40 grams",
      "B. 3.20 grams",
      "C. 1.28 grams",
      "D. 12.8 grams"
    ],
    answer: "A. 6.40 grams"
  },
  {
    question: "WAEC Chemistry: Which of the following laws or principles states that it is impossible to simultaneously determine both the exact position and exact momentum of a subatomic particle like an electron?",
    options: [
      "A. Pauli Exclusion Principle",
      "B. Hund's Rule of Maximum Multiplicity",
      "C. Heisenberg Uncertainty Principle",
      "D. Aufbau Principle"
    ],
    answer: "C. Heisenberg Uncertainty Principle"
  },
  {
    question: "WAEC Chemistry: What is the correct systematic IUPAC name for the organic molecular structure given as: CH₃-CH(CH₃)-C≡C-CH₂-CH₃?",
    options: [
      "A. 2-methylhex-3-yne",
      "B. 5-methylhex-3-yne",
      "C. 2-methylhex-4-yne",
      "D. Isoheptyne"
    ],
    answer: "A. 2-methylhex-3-yne"
  },
  {
    question: "WAEC Chemistry: During the cationic hydrolysis of an aqueous analytical solution of Ammonium Chloride (NH₄Cl), the resulting medium becomes:",
    options: [
      "A. Strongly alkaline because OH⁻ ions are liberated",
      "B. Weakly acidic because protons (H⁺) are generated",
      "C. Completely neutral since it is a salt of a strong acid and base",
      "D. Amphoteric depending on the ambient temperature"
    ],
    answer: "B. Weakly acidic because protons (H⁺) are generated"
  },
  {
    question: "WAEC Chemistry: The technical process of heating a complex sulfide ore heavily in the presence of excess air to convert it into a metallic oxide and volatile sulfur (IV) oxide gas is termed:",
    options: [
      "A. Calcination",
      "B. Smelting",
      "C. Roasting",
      "D. Electrolytic refining"
    ],
    answer: "C. Roasting"
  },
  {
    question: "WAEC Chemistry: What is the maximum number of structural electrons that can comfortably occupy the 'd' sub-shell orbital of a transition metal atom in its ground state?",
    options: [
      "A. 2 electrons",
      "B. 6 electrons",
      "C. 10 electrons",
      "D. 14 electrons"
    ],
    answer: "C. 10 electrons"
  },
  {
    question: "WAEC Chemistry: Calculate the empirical formula of a volatile liquid compound containing 84.0% Carbon and 16.0% Hydrogen by mass. [C = 12, H = 1]",
    options: [
      "A. CH₂",
      "B. C₂H₅",
      "C. C₇H₁₆",
      "D. C₃H₈"
    ],
    answer: "C. C₇H₁₆"
  },
  {
    question: "WAEC Chemistry: In the industrial manufacturing of Tetraoxosulfate (VI) acid via the Contact Process, the optimal operational catalyst inside the reaction chamber is:",
    options: [
      "A. Finely divided iron gauze",
      "B. Finely divided Nickel",
      "C. Vanadium (V) Oxide (V₂O₅)",
      "D. Platinum-rhodium alloy"
    ],
    answer: "C. Vanadium (V) Oxide (V₂O₅)"
  },
  {
    question: "WAEC Chemistry: Water has an unusually high boiling point and high latent heat of vaporization compared to other hydrides of Group 6 elements (like H₂S) due to the presence of:",
    options: [
      "A. Strong covalent intramolecular bonds",
      "B. Intermolecular hydrogen bonding networks",
      "C. High electrostatic ionic attractions",
      "D. Temporary Van der Waals dispersion forces"
    ],
    answer: "B. Intermolecular hydrogen bonding networks"
  },
  {
    question: "WAEC Chemistry: Which of the following analytical laboratory reagents is used exclusively to test for alkanals because it forms a bright silver mirror on reduction?",
    options: [
      "A. Fehling's solution",
      "B. Tollen's reagent (Ammoniacal silver nitrate)",
      "C. Lucas reagent",
      "D. Acidified Potassium Heptaoxodichromate (VI)"
    ],
    answer: "B. Tollen's reagent (Ammoniacal silver nitrate)"
  },
  {
    question: "WAEC Chemistry: What volume of 0.25 mol/dm³ Hydrochloric acid (HCl) would completely neutralize exactly 40.0 cm³ of a 0.10 mol/dm³ Sodium Hydroxide (NaOH) solution?",
    options: [
      "A. 16.0 cm³",
      "B. 25.0 cm³",
      "C. 32.0 cm³",
      "D. 8.0 cm³"
    ],
    answer: "A. 16.0 cm³"
  },
  {
    question: "WAEC Chemistry: The reaction between an alkanoic acid and an alkanol in the presence of concentrated H₂SO₄ catalyst yields a sweet-smelling organic compound via:",
    options: [
      "A. Saponification",
      "B. Esterification",
      "C. Fermentation",
      "D. Alkylation"
    ],
    answer: "B. Esterification"
  },
  {
    question: "WAEC Chemistry: The spontaneous boiling point elevation and freezing point depression observed in analytical solutions are examples of:",
    options: [
      "A. Periodic properties",
      "B. Colligative properties",
      "C. Allotropic properties",
      "D. Empirical properties"
    ],
    answer: "B. Colligative properties"
  },
  {
    question: "WAEC Chemistry: What type of crystalline salt is potassium aluminum tetraoxosulfate (VI) dodecayhydrate, KAl(SO₄)₂·12H₂O (Common Alum)?",
    options: [
      "A. Normal salt",
      "B. Acid salt",
      "C. Basic salt",
      "D. Double salt"
    ],
    answer: "D. Double salt"
  },
  {
    question: "WAEC Chemistry: According to the kinetic theory of gases, the absolute temperature of a gas is a direct quantitative measure of its molecules' average:",
    options: [
      "A. Potential energy",
      "B. Kinetic energy",
      "C. Linear momentum",
      "D. Root-mean-square velocity"
    ],
    answer: "B. Kinetic energy"
  },
  {
    question: "WAEC Chemistry: The phenomenon where an element exists in two or more distinct structural modifications in the same physical state, such as graphite and diamond for carbon, is called:",
    options: [
      "A. Isomerism",
      "B. Allotropy",
      "C. Isotopy",
      "D. Polymorphism"
    ],
    answer: "B. Allotropy"
  },
  {
    question: "WAEC Chemistry: Which of the following crystalline substances spontaneously loses its water of crystallization when exposed to the ambient atmosphere?",
    options: [
      "A. Deliquescent substance",
      "B. Hygroscopic substance",
      "C. Efflorescent substance",
      "D. Fluorescent substance"
    ],
    answer: "C. Efflorescent substance"
  },
  {
    question: "WAEC Chemistry: Calculate the percentage by mass of Nitrogen in an pure sample of Ammonium Tetraoxosulfate (VI), (NH₄)₂SO₄. [N = 14, H = 1, S = 32, O = 16]",
    options: [
      "A. 21.2%",
      "B. 10.6%",
      "C. 14.0%",
      "D. 28.2%"
    ],
    answer: "A. 21.2%"
  },
  {
    question: "WAEC Chemistry: The process by which natural rubber is heated with sulfur to cross-link polymer chains, making it harder, more elastic, and highly resistant to structural wear is called:",
    options: [
      "A. Saponification",
      "B. Vulcanization",
      "C. Polymerization",
      "D. Hydrogenation"
    ],
    answer: "B. Vulcanization"
  },
  {
    question: "WAEC Chemistry: Which of the following particulate rays or emissions emitted during radioactive decay is completely identical to a helium nucleus?",
    options: [
      "A. Alpha particle",
      "B. Beta particle",
      "C. Gamma ray",
      "D. X-ray"
    ],
    answer: "A. Alpha particle"
  },
  {
    question: "WAEC Chemistry: An increase in the temperature of a reacting system increases the overall rate of a chemical reaction fundamentally by increasing the:",
    options: [
      "A. Total activation energy barrier",
      "B. Frequency of effective molecular collisions",
      "C. Surface area of the reacting phases",
      "D. Equilibrium constant (Kc) value"
    ],
    answer: "B. Frequency of effective molecular collisions"
  },
  {
    question: "WAEC Chemistry: What mass of Calcium Carbonate (CaCO₃) is required to produce exactly 5.6 dm³ of Carbon (IV) oxide gas at standard temperature and pressure (STP)? [Ca = 40, C = 12, O = 16, Molar Volume at STP = 22.4 dm³]",
    options: [
      "A. 25.0 grams",
      "B. 50.0 grams",
      "C. 12.5 grams",
      "D. 10.0 grams"
    ],
    answer: "C. 12.5 grams"
  },
  {
    question: "WAEC Chemistry: The structural functional group configuration that identifies the homologous series family of Alkanoates (Esters) is:",
    options: [
      "A. -OH",
      "B. -COOH",
      "C. -COO-",
      "D. -CHO"
    ],
    answer: "C. -COO-"
  },
  {
    question: "WAEC Chemistry: The quantitative law which states that the rate of diffusion or effusion of a gas is inversely proportional to the square root of its density at constant temperature and pressure is:",
    options: [
      "A. Boyle's Law",
      "B. Charles's Law",
      "C. Graham's Law",
      "D. Dalton's Law"
    ],
    answer: "C. Graham's Law"
  },{
    question: "WAEC Chemistry: Given the standard electrode potentials: Zn²⁺/Zn = -0.76 V and Cu²⁺/Cu = +0.34 V, calculate the standard electromotive force (e.m.f.) of the resulting Daniel electrochemical cell.",
    options: [
      "A. +1.10 V",
      "B. -1.10 V",
      "C. +0.42 V",
      "D. -0.42 V"
    ],
    answer: "A. +1.10 V"
  },
  {
    question: "WAEC Chemistry: The kinetic parameters of an active radioactive isotope show a half-life of 20 minutes. What fraction of the original mass of the sample remains un-decayed after exactly 1 hour?",
    options: [
      "A. 1/8",
      "B. 1/4",
      "C. 1/16",
      "D. 1/3"
    ],
    answer: "A. 1/8"
  },
  {
    question: "WAEC Chemistry: Which of the following gas behaviors or corrections explains why real gases deviate significantly from ideal gas behavior at exceptionally high pressures and low temperatures?",
    options: [
      "A. Intermolecular attractive forces and the finite volume occupied by the gas molecules themselves",
      "B. The continuous random elastic collisions between fast-moving gas molecules",
      "C. The absolute zero kinetic boundary conditions defined by Kelvin's scale",
      "D. The relationship between effusion rates and the square root of relative molecular masses"
    ],
    answer: "A. Intermolecular attractive forces and the finite volume occupied by the gas molecules themselves"
  },
  {
    question: "WAEC Chemistry: What is the correct IUPAC systematic name for the coordination complex compound represented by the formula [Co(NH₃)₅Cl]Cl₂?",
    options: [
      "A. Pentaamminechlorocobalt(III) chloride",
      "B. Pentaamminechlorocobalt(II) chloride",
      "C. Chloropentaamminecobalt(III) chloride",
      "D. Pentaamminechlorocobaltate(III) chloride"
    ],
    answer: "A. Pentaamminechlorocobalt(III) chloride"
  },
  {
    question: "WAEC Chemistry: A gaseous mixture contains 4.0 grams of Methane (CH₄) and 11.0 grams of Carbon (IV) Oxide (CO₂). If the total pressure of the container is 600 mmHg, calculate the partial pressure exerted by the Methane gas. [C = 12, H = 1, O = 16]",
    options: [
      "A. 300 mmHg",
      "B. 200 mmHg",
      "C. 400 mmHg",
      "D. 150 mmHg"
    ],
    answer: "A. 300 mmHg"
  },
  {
    question: "WAEC Chemistry: The chemical synthesis reaction for the production of sulfur (VI) oxide gas is represented by the equilibrium equation: 2SO₂(g) + O₂(g) ⇌ 2SO₃(g); ΔH = -197 kJ/mol. According to Le Chatelier's principle, an increase in the total pressure of the system at equilibrium will:",
    options: [
      "A. Shift the equilibrium position to the right, favoring the yield of SO₃",
      "B. Shift the equilibrium position to the left, favoring the yield of SO₂",
      "C. Have no overall effect on the yield of gases because it is a closed system",
      "D. Decrease the numerical value of the equilibrium constant (Kc)"
    ],
    answer: "A. Shift the equilibrium position to the right, favoring the yield of SO₃"
  },
  {
    question: "WAEC Chemistry: Which of the following types of hybrid orbitals are formed by the central carbon atoms inside an ethyne (C₂H₂) molecule to produce a linear geometric structure?",
    options: [
      "A. sp hybrid orbitals",
      "B. sp² hybrid orbitals",
      "C. sp³ hybrid orbitals",
      "D. dsp² hybrid orbitals"
    ],
    answer: "A. sp hybrid orbitals"
  },
  {
    question: "WAEC Chemistry: The principal ore of iron, Hematite (Fe₂O₃), is reduced to molten metallic iron inside the industrial blast furnace. The chemical compound that acts as the primary reducing agent in the hottest zone of the furnace is:",
    options: [
      "A. Carbon (II) Oxide (CO)",
      "B. Carbon (IV) Oxide (CO₂)",
      "C. Unburnt coke carbon (C)",
      "D. Limestone calcium oxide (CaO)"
    ],
    answer: "A. Carbon (II) Oxide (CO)"
  },
  {
    question: "WAEC Chemistry: Calculate the total volume of Oxygen gas at standard temperature and pressure (STP) that would be liberated at the anode when a current of 2.0 Amperes is passed through dilute H₂SO₄ for 9,650 seconds. [Molar Volume of gas at STP = 22.4 dm³, 1 Faraday = 96,500 C]",
    options: [
      "A. 1.12 dm³",
      "B. 2.24 dm³",
      "C. 0.56 dm³",
      "D. 4.48 dm³"
    ],
    answer: "A. 1.12 dm³"
  },
  {
    question: "WAEC Chemistry: The organic laboratory reaction where an bromoalkane is treated with a hot, concentrated ethanolic solution of Potassium Hydroxide (KOH) yields an alkene through which primary mechanism?",
    options: [
      "A. Nucleophilic substitution",
      "B. Electrophilic addition",
      "C. Elimination reaction",
      "D. Free radical substitution"
    ],
    answer: "C. Elimination reaction"
  },
  {
    question: "WAEC Chemistry: Which of the following salts undergoes anionic hydrolysis in an aqueous solution, causing the resulting medium to turn red litmus paper blue?",
    options: [
      "A. Sodium Ethanoate (CH₃COONa)",
      "B. Ammonium Chloride (NH₄Cl)",
      "C. Sodium Chloride (NaCl)",
      "D. Copper (II) Tetraoxosulfate (VI) (CuSO₄)"
    ],
    answer: "A. Sodium Ethanoate (CH₃COONa)"
  },
  {
    question: "WAEC Chemistry: The functional parameter that describes an element that can lose electrons from both its outermost 's' shell and its inner filled 'd' sub-shell orbitals, resulting in variable oxidation states, classifies it as a:",
    options: [
      "A. Halogen element",
      "B. Transition metal",
      "C. Alkali earth metal",
      "D. Noble gas core"
    ],
    answer: "B. Transition metal"
  },
  {
    question: "WAEC Chemistry: What is the correct systematic IUPAC name for the dicarboxylic organic molecular structure represented by the formula: HOOC-CH₂-CH₂-COOH?",
    options: [
      "A. Butanedioic acid",
      "B. Ethanedioic acid",
      "C. Propanedioic acid",
      "D. Succinic commercial acid"
    ],
    answer: "A. Butanedioic acid"
  },
  {
    question: "WAEC Chemistry: Calculate the hydrogen ion concentration [H⁺] and resulting pH of a 0.005 mol/dm³ solution of a strong diprotic acid like Tetraoxosulfate (VI) acid (H₂SO₄).",
    options: [
      "A. [H⁺] = 0.010 mol/dm³, pH = 2.0",
      "B. [H⁺] = 0.005 mol/dm³, pH = 2.3",
      "C. [H⁺] = 0.010 mol/dm³, pH = 1.0",
      "D. [H⁺] = 0.001 mol/dm³, pH = 3.0"
    ],
    answer: "A. [H⁺] = 0.010 mol/dm³, pH = 2.0"
  },
  {
    question: "WAEC Chemistry: The structural property where heavy oil polymers are broken down into lighter, highly volatile unsaturated gaseous hydrocarbons like ethene using high temperatures and catalysts is called:",
    options: [
      "A. Fractional refining",
      "B. Catalytic cracking",
      "C. Reforming",
      "D. Polymerization"
    ],
    answer: "B. Catalytic cracking"
  },
  {
    question: "WAEC Chemistry: Which of the following standard chemical laboratory drying agents is chemically acidic, making it completely unsuitable for drying alkaline gases like Ammonia?",
    options: [
      "A. Fused Calcium Chloride",
      "B. Concentrated Tetraoxosulfate (VI) acid",
      "C. Calcium Oxide (Quicklime)",
      "D. Modified Silica Gel grid"
    ],
    answer: "B. Concentrated Tetraoxosulfate (VI) acid"
  },
  {
    question: "WAEC Chemistry: The constant random zig-zag motion of tiny pollen grains suspended in calm water, caused by continuous uneven bombardment from fast-moving water molecules, is known as:",
    options: [
      "A. Dialysis migration",
      "B. Brownian motion",
      "C. Tyndall scattering",
      "D. Osmotic effusion"
    ],
    answer: "B. Brownian motion"
  },
  {
    question: "WAEC Chemistry: What mass of Sodium Hydroxide (NaOH) crystals must be weighed out to prepare exactly 250 cm³ of a 0.20 mol/dm³ standard volumetric solution? [Na = 23, O = 16, H = 1]",
    options: [
      "A. 2.00 grams",
      "B. 4.00 grams",
      "C. 1.00 grams",
      "D. 8.00 grams"
    ],
    answer: "A. 2.00 grams"
  },
  {
    question: "WAEC Chemistry: The thermodynamic parameter defined as the total measure of molecular disorderliness or randomness within a chemical reacting system is called:",
    options: [
      "A. Enthalpy",
      "B. Entropy",
      "C. Internal free energy",
      "D. Latent heat threshold"
    ],
    answer: "B. Entropy"
  },
  {
    question: "WAEC Chemistry: Which of the following forms of pollutants or gaseous emissions is responsible for binding firmly with blood hemoglobin to form carboxyhemoglobin, reducing cellular oxygen transport?",
    options: [
      "A. Carbon (IV) Oxide gas",
      "B. Carbon (II) Oxide gas",
      "C. Sulfur (IV) Oxide gas",
      "D. Nitrogen (IV) Oxide gas"
    ],
    answer: "B. Carbon (II) Oxide gas"
  },
  {
    question: "WAEC Chemistry: According to the electron configuration principles, what is the maximum number of structural electrons that can completely occupy the third (M) principal shell level of an atom?",
    options: [
      "A. 8 electrons",
      "B. 18 electrons",
      "C. 32 electrons",
      "D. 2 electrons"
    ],
    answer: "B. 18 electrons"
  },
  {
    question: "WAEC Chemistry: The structural phenomenon where two or more distinct organic compounds share the exact same molecular formula but display completely different connectivity arrangements of atoms is called:",
    options: [
      "A. Stereoisomerism",
      "B. Structural isomerism",
      "C. Allotropy",
      "D. Homology patterns"
    ],
    answer: "B. Structural isomerism"
  },
  {
    question: "WAEC Chemistry: The raw materials required for the structural manufacturing of commercial hard soap blocks during the industrial process of saponification are:",
    options: [
      "A. Vegetable oils/fats and Sodium Hydroxide",
      "B. Free fatty acids and Potassium Hydroxide",
      "C. Hydrocarbon chains and molten sulfur",
      "D. Ethanol liquids and concentrated acids"
    ],
    answer: "A. Vegetable oils/fats and Sodium Hydroxide"}, {
    question: "WAEC Chemistry: An organic compound has an empirical formula of CH₂O and a relative molecular mass of 180. Calculate the total number of hydrogen atoms present in one molecule of this compound. [C = 12, H = 1, O = 16]",
    options: [
      "A. 6 hydrogen atoms",
      "B. 12 hydrogen atoms",
      "C. 2 hydrogen atoms",
      "D. 18 hydrogen atoms"
    ],
    answer: "B. 12 hydrogen atoms"
  },
  {
    question: "WAEC Chemistry: Which of the following electron configurations represents a transition metal atom that displays an exceptional extra-stable half-filled 'd' sub-shell structure in its ground state?",
    options: [
      "A. 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁴",
      "B. 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d⁵",
      "C. 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁵",
      "D. 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d¹⁰"
    ],
    answer: "B. 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d⁵"
  },
  {
    question: "WAEC Chemistry: During the commercial electrolysis of brine using the Nelson diaphragm cell, the principal products collected at the anode, cathode, and within the cell electrolyte are respectively:",
    options: [
      "A. Chlorine gas, Hydrogen gas, and Sodium Hydroxide",
      "B. Hydrogen gas, Chlorine gas, and Sodium Metal",
      "C. Oxygen gas, Hydrogen gas, and Hydrochloric acid",
      "D. Chlorine gas, Oxygen gas, and Sodium Metal"
    ],
    answer: "A. Chlorine gas, Hydrogen gas, and Sodium Hydroxide"
  },
  {
    question: "WAEC Chemistry: What is the correct systematic IUPAC name for the dicarboxylic organic compound represented by the formula: HOOC-COOH (commonly known as oxalic acid)?",
    options: [
      "A. Ethanedioic acid",
      "B. Propanedioic acid",
      "C. Methanedioic acid",
      "D. Butanedioic acid"
    ],
    answer: "A. Ethanedioic acid"
  },
  {
    question: "WAEC Chemistry: A pure sample of a salt forms a white gelatinous precipitate when treated with a few drops of aqueous ammonia. The precipitate completely dissolves in an excess of the reagent to yield a clear colorless solution. This test confirms the presence of:",
    options: [
      "A. Al³⁺ ions",
      "B. Zn²⁺ ions",
      "C. Pb²⁺ ions",
      "D. Cu²⁺ ions"
    ],
    answer: "B. Zn²⁺ ions"
  },
  {
    question: "WAEC Chemistry: According to the principles of chemical equilibrium, what is the correct mathematical expression for the equilibrium constant (Kc) of the heterogeneous reaction represented by: C(s) + CO₂(g) ⇌ 2CO(g)?",
    options: [
      "A. Kc = [CO]² / ([C][CO₂])",
      "B. Kc = [CO]² / [CO₂]",
      "C. Kc = [CO₂] / [CO]²",
      "D. Kc = [CO] / [CO₂]"
    ],
    answer: "B. Kc = [CO]² / [CO₂]"
  },
  {
    question: "WAEC Chemistry: The modern thermodynamic parameter representing the absolute baseline temperature value known as absolute zero corresponds to which scale parameter?",
    options: [
      "A. -273.15 °C or 0 K",
      "B. 0 °C or 273.15 K",
      "C. -100 °C or 173.15 K",
      "D. -459.67 °C or 0 K"
    ],
    answer: "A. -273.15 °C or 0 K"
  },
  {
    question: "WAEC Chemistry: Which of the following statements explains why the atomic radius of elements decreases progressively across a specific period from left to right in the periodic table?",
    options: [
      "A. The total number of principal electron shells increases significantly",
      "B. The nuclear charge increases while the electron shielding effect remains constant",
      "C. The elements become increasingly electropositive across the period",
      "D. The total mass of the subatomic neutrons increases sharply"
    ],
    answer: "B. The nuclear charge increases while the electron shielding effect remains constant"
  },
  {
    question: "WAEC Chemistry: Calculate the exact volume of Carbon (IV) Oxide gas measured at standard temperature and pressure (STP) that would be released by the complete thermal decomposition of 10.0 grams of pure Calcium Carbonate (CaCO₃). [Ca = 40, C = 12, O = 16, Molar Volume at STP = 22.4 dm³]",
    options: [
      "A. 2.24 dm³",
      "B. 1.12 dm³",
      "C. 4.48 dm³",
      "D. 22.4 dm³"
    ],
    answer: "A. 2.24 dm³"
  },
  {
    question: "WAEC Chemistry: The esterification reaction between ethanoic acid and ethanol reaches a dynamic equilibrium. Which of the following operations can be applied to shift the equilibrium to favor the yield of ethyl ethanoate?",
    options: [
      "A. Adding an excess volume of water to the reacting mixture",
      "B. Continuous removal of water as it is formed during the process",
      "C. Increasing the overall pressure of the liquid system",
      "D. Using a basic alkaline catalyst instead of an acid catalyst"
    ],
    answer: "B. Continuous removal of water as it is formed during the process"
  },
  {
    question: "WAEC Chemistry: What type of strong chemical attraction holds the individual ions together inside a coordinate covalent compound such as the ammonium ion (NH₄⁺)?",
    options: [
      "A. The sharing of an electron pair provided entirely by one of the bonding atoms",
      "B. The mutual sharing of valence electrons contributed equally by both atoms",
      "C. The strong electrostatic force between oppositely charged spherical ions",
      "D. The temporary polarization loops created by fast-moving electron clouds"
    ],
    answer: "A. The sharing of an electron pair provided entirely by one of the bonding atoms"
  },
  {
    question: "WAEC Chemistry: During the fractional refining of crude petroleum, which of the following hydrocarbon fractions is collected at the lowest boiling point range at the top of the tower?",
    options: [
      "A. Kerosene (Paraffin oil)",
      "B. Liquefied Petroleum Gas (LPG)",
      "C. Petrol (Gasoline)",
      "D. Diesel oil (Gas oil)"
    ],
    answer: "B. Liquefied Petroleum Gas (LPG)"
  },
  {
    question: "WAEC Chemistry: Calculate the standard cell potential (E°cell) of an electrochemical cell whose structural cell reaction path is represented by: Mg(s) + 2Ag⁺(aq) → Mg²⁺(aq) + 2Ag(s), given that E°(Mg²⁺/Mg) = -2.37 V and E°(Ag⁺/Ag) = +0.80 V.",
    options: [
      "A. +3.17 V",
      "B. -3.17 V",
      "C. +1.57 V",
      "D. -1.57 V"
    ],
    answer: "A. +3.17 V"
  },
  {
    question: "WAEC Chemistry: The localized spatial region around the nucleus of an atom where there is the maximum statistical probability of locating an electron is called a/an:",
    options: [
      "A. Energy shell pathway",
      "B. Atomic orbital",
      "C. Subatomic quantum path",
      "D. Line spectrum loop"
    ],
    answer: "B. Atomic orbital"
  },
  {
    question: "WAEC Chemistry: Which of the following standard gaseous drying agents is highly basic, meaning it can only be used to dry alkaline gases like Ammonia?",
    options: [
      "A. Concentrated H₂SO₄",
      "B. Fused Calcium Chloride",
      "C. Calcium Oxide (Quicklime)",
      "D. Phosphorus (V) Oxide"
    ],
    answer: "C. Calcium Oxide (Quicklime)"
  },
  {
    question: "WAEC Chemistry: What is the correct IUPAC systematic name for the organic compound family belonging to the alkanone family represented by: CH₃-CO-CH₂-CH₂-CH₃?",
    options: [
      "A. Pentan-2-one",
      "B. Pentan-3-one",
      "C. Methyl propyl ketone",
      "D. Butan-2-one"
    ],
    answer: "A. Pentan-2-one"
  },
  {
    question: "WAEC Chemistry: The localized chemical property of an element that measures its relative structural capacity to attract a shared pair of bonding electrons toward itself inside a covalent molecule is:",
    options: [
      "A. Electron affinity",
      "B. Electronegativity",
      "C. Ionization energy",
      "D. Electropositivity parameter"
    ],
    answer: "B. Electronegativity"
  },
  {
    question: "WAEC Chemistry: Calculate the exact concentration in mol/dm³ of an aqueous solution prepared by dissolving 4.9 grams of pure Tetraoxosulfate (VI) acid (H₂SO₄) in distilled water to make exactly 500 cm³ of solution. [H = 1, S = 32, O = 16]",
    options: [
      "A. 0.10 mol/dm³",
      "B. 0.05 mol/dm³",
      "C. 0.20 mol/dm³",
      "D. 0.50 mol/dm³"
    ],
    answer: "A. 0.10 mol/dm³"
  },
  {
    question: "WAEC Chemistry: The process by which two or more smaller, lightweight unsaturated monomer molecules link up structurally to form a large macro-chain without the elimination of any small byproduct molecule is called:",
    options: [
      "A. Condensation polymerization",
      "B. Addition polymerization",
      "C. Esterification structural link",
      "D. Catalytic cracking alignment"
    ],
    answer: "B. Addition polymerization"
  },
  {
    question: "WAEC Chemistry: Which of the following analytical options is responsible for causing permanent hardness in a natural municipal water supply layout?",
    options: [
      "A. Calcium hydrogentrioxocarbonate (IV)",
      "B. Calcium tetraoxosulfate (VI)",
      "C. Sodium chloride mineral blocks",
      "D. Magnesium trioxocarbonate (IV)"
    ],
    answer: "B. Calcium tetraoxosulfate (VI)"
  },
  {
    question: "WAEC Chemistry: According to Faraday's second law of electrolysis, when the same quantity of electricity is passed through different electrolytes, the masses of the individual substances discharged at the electrodes are directly proportional to their:",
    options: [
      "A. Relative atomic masses",
      "B. Chemical equivalent weights",
      "C. Total valency tracking matrices",
      "D. Ionic radius boundaries"
    ],
    answer: "B. Chemical equivalent weights"
  },
  {
    question: "WAEC Chemistry: What is the geometric shape of an individual water (H₂O) molecule based on electron pair repulsion theories?",
    options: [
      "A. Linear geometry",
      "B. V-shaped / Bent structure",
      "C. Trigonal planar geometry",
      "D. Tetrahedral matrix shape"
    ],
    answer: "B. V-shaped / Bent structure"
  }, {
    question: "WAEC Chemistry: An organic compound contains 40.0% Carbon, 6.7% Hydrogen, and 53.3% Oxygen by mass. If its relative molecular mass is 60, what is its true molecular formula? [C = 12, H = 1, O = 16]",
    options: [
      "A. CH₂O",
      "B. C₂H₄O₂",
      "C. C₃H₆O₃",
      "D. C₄H₈O"
    ],
    answer: "B. C₂H₄O₂"
  },
  {
    question: "WAEC Chemistry: Which of the following particulate rays or emissions possesses the highest penetrating power across space, requiring thick lead blocks to be completely stopped?",
    options: [
      "A. Alpha particles",
      "B. Beta particles",
      "C. Gamma rays",
      "D. Positron emissions"
    ],
    answer: "C. Gamma rays"
  },
  {
    question: "WAEC Chemistry: The quantitative law which states that when gases react, they do so in volumes which bear a simple whole-number ratio to one another and to the gaseous products, provided temperature and pressure remain constant, is:",
    options: [
      "A. Avogadro's Law",
      "B. Gay-Lussac's Law of Combining Volumes",
      "C. Graham's Law of Diffusion",
      "D. Dalton's Law of Partial Pressures"
    ],
    answer: "B. Gay-Lussac's Law of Combining Volumes"
  },
  {
    question: "WAEC Chemistry: What is the correct systematic IUPAC name for the complex coordination compound represented by the formula K₃[Fe(CN)₆]?",
    options: [
      "A. Potassium hexacyanoferrate(II)",
      "B. Potassium hexacyanoferrate(III)",
      "C. Potassium hexacyanoiron(III)",
      "D. Tripotassium hexacyanoferrate"
    ],
    answer: "B. Potassium hexacyanoferrate(III)"
  },
  {
    question: "WAEC Chemistry: In the quantitative preparation of a buffer solution composed of a weak acid and its conjugate salt, the operational pH is mathematically modeled by the:",
    options: [
      "A. Le Chatelier Equation",
      "B. Henderson-Hasselbalch Equation",
      "C. Arrhenius Rate Law",
      "D. Faraday Equation Matrix"
    ],
    answer: "B. Henderson-Hasselbalch Equation"
  },
  {
    question: "WAEC Chemistry: What is the maximum number of structural electrons that can comfortably occupy the third (M) principal energy shell of an atom?",
    options: [
      "A. 8 electrons",
      "B. 18 electrons",
      "C. 32 electrons",
      "D. 2 electrons"
    ],
    answer: "B. 18 electrons"
  },
  {
    question: "WAEC Chemistry: The kinetic parameter of a chemical reacting system dictates that adding a positive catalyst increases the reaction velocity primarily by:",
    options: [
      "A. Increasing the overall enthalpy change (ΔH) of the system",
      "B. Lowering the activation energy barrier by providing an alternative pathway",
      "C. Increasing the average kinetic energy of the reacting molecules",
      "D. Shifting the equilibrium constant position toward the products"
    ],
    answer: "B. Lowering the activation energy barrier by providing an alternative pathway"
  },
  {
    question: "WAEC Chemistry: What is the exact geometric shape of a sulfur (VI) fluoride (SF₆) molecule based on valence shell electron pair repulsion?",
    options: [
      "A. Tetrahedral",
      "B. Trigonal bipyramidal",
      "C. Octahedral",
      "D. Square planar"
    ],
    answer: "C. Octahedral"
  },
  {
    question: "WAEC Chemistry: Calculate the total quantity of electricity required to completely discharge exactly 0.50 moles of trivalent Aluminum ions (Al³⁺) at the cathode during electrolysis.",
    options: [
      "A. 48,250 Coulombs",
      "B. 96,500 Coulombs",
      "C. 144,750 Coulombs",
      "D. 289,000 Coulombs"
    ],
    answer: "C. 144,750 Coulombs"
  },
  {
    question: "WAEC Chemistry: The type of isomerism displayed by organic molecules that share the same structural connectivity but differ in the spatial arrangement of atoms around a rigid carbon-carbon double bond is:",
    options: [
      "A. Optical isomerism",
      "B. Geometrical (cis-trans) isomerism",
      "C. Functional group isomerism",
      "D. Chain isomerism"
    ],
    answer: "B. Geometrical (cis-trans) isomerism"
  },
  {
    question: "WAEC Chemistry: Which of the following analytical salts will undergo cationic hydrolysis in an aqueous solution, causing the final medium to turn blue litmus paper red?",
    options: [
      "A. Sodium Carbonate (Na₂CO₃)",
      "B. Ammonium Sulfate ((NH₄)₂SO₄)",
      "C. Potassium Nitrate (KNO₂)",
      "D. Sodium Chloride (NaCl)"
    ],
    answer: "B. Ammonium Sulfate ((NH₄)₂SO₄)"
  },
  {
    question: "WAEC Chemistry: The standard chemical reagent deployed in qualitative analysis to explicitly distinguish between Alkanals and Alkanones by forming a red-brown precipitate is:",
    options: [
      "A. Fehling's solution",
      "B. Lucas reagent",
      "C. Litmus indicator matrix",
      "D. Bromine water solution"
    ],
    answer: "A. Fehling's solution"
  },
  {
    question: "WAEC Chemistry: What is the correct systematic IUPAC name for the branched hydrocarbon structure: CH₃-CH(CH₃)-CH₂-CH(CH₃)-CH₃?",
    options: [
      "A. 2,4-dimethylpentane",
      "B. 2,4-methylpentane",
      "C. Isoheptane",
      "D. 1,3,3-trimethylbutane"
    ],
    answer: "A. 2,4-dimethylpentane"
  },
  {
    question: "WAEC Chemistry: The localized periodic property that measures the energy released when an isolated gaseous atom in its ground state accepts an electron to form a negative ion is:",
    options: [
      "A. Ionization energy",
      "B. Electronegativity",
      "C. Electron affinity",
      "D. Electropositivity"
    ],
    answer: "C. Electron affinity"
  },
  {
    question: "WAEC Chemistry: Calculate the concentration in mol/dm³ of an aqueous solution prepared by dissolving 10.0 grams of Sodium Hydroxide (NaOH) to make exactly 250 cm³ of volumetric solution. [Na = 23, O = 16, H = 1]",
    options: [
      "A. 1.00 mol/dm³",
      "B. 0.50 mol/dm³",
      "C. 0.25 mol/dm³",
      "D. 2.00 mol/dm³"
    ],
    answer: "A. 1.00 mol/dm³"
  },
  {
    question: "WAEC Chemistry: The structural processing technique where high-molecular-weight fractions of petroleum are broken down into more volatile, lower-molecular-weight alkanes and alkenes under heat and catalytic control is:",
    options: [
      "A. Reforming",
      "B. Cracking",
      "C. Polymerization",
      "D. Isomerization"
    ],
    answer: "B. Cracking"
  },
  {
    question: "WAEC Chemistry: Which of the following compounds exhibits strong coordinate covalent bonding alongside ordinary covalent parameters within its independent ionic structural unit?",
    options: [
      "A. Ammonium chloride (NH₄Cl)",
      "B. Methane (CH₄)",
      "C. Carbon (IV) oxide (CO₂)",
      "D. Water ice matrix (H₂O)"
    ],
    answer: "A. Ammonium chloride (NH₄Cl)"
  },
  {
    question: "WAEC Chemistry: The raw industrial materials required for the manufacturing of commercial soft soaps or liquid detergents during saponification are fats/oils and:",
    options: [
      "A. Sodium Hydroxide",
      "B. Potassium Hydroxide",
      "C. Calcium Carbonate",
      "D. Ammonium Chloride"
    ],
    answer: "B. Potassium Hydroxide"
  },
  {
    question: "WAEC Chemistry: Which of the following statements details the accurate homeostatic behavior of water regarding its unusually high surface tension and boiling point?",
    options: [
      "A. The presence of dense networks of intermolecular hydrogen bonds",
      "B. The existence of high electropositive covalent structures",
      "C. The rapid random tracking velocity of free water atoms",
      "D. The impact of localized atmospheric pressure variations"
    ],
    answer: "A. The presence of dense networks of intermolecular hydrogen bonds"
  },
  {
    question: "WAEC Chemistry: Calculate the mass of Calcium Oxide (CaO) produced by the complete thermal decomposition of 50.0 grams of pure Calcium Carbonate (CaCO₃). [Ca = 40, C = 12, O = 16]",
    options: [
      "A. 28.0 grams",
      "B. 14.0 grams",
      "C. 56.0 grams",
      "D. 42.0 grams"
    ],
    answer: "A. 28.0 grams"
  },
  {
    question: "WAEC Chemistry: The type of chemical reaction that converts vegetable oils into hard margarine blocks via the addition of hydrogen gas at high pressure in the presence of a nickel catalyst is:",
    options: [
      "A. Dehydrogenation",
      "B. Saponification",
      "C. Hydrogenation",
      "D. Esterification"
    ],
    answer: "C. Hydrogenation"
  },
  {
    question: "WAEC Chemistry: An electrochemical cell features standard half-cell potentials: Al³⁺/Al = -1.66 V and Ag⁺/Ag = +0.80 V. Calculate the total standard electromotive force (e.m.f.) expected from this cell grid.",
    options: [
      "A. +2.46 V",
      "B. -2.46 V",
      "C. +0.86 V",
      "D. -0.86 V"
    ],
    answer: "A. +2.46 V"
  },
  {
    question: "WAEC Chemistry: Finely divided iron is utilized as the primary industrial catalyst during the commercial manufacture of ammonia gas via the:",
    options: [
      "A. Contact Process",
      "B. Haber Process",
      "C. Solvay Process",
      "D. Down's Process"
    ],
    answer: "B. Haber Process"
  },
  {
    question: "WAEC Chemistry: The spontaneous boiling point elevation and freezing point depression observed when a non-volatile solute is added to a volatile solvent are examples of:",
    options: [
      "A. Periodic functions",
      "B. Colligative properties",
      "C. Allotropic structures",
      "D. Empirical matrices"
    ],
    answer: "B. Colligative properties"
  },
  {
    question: "WAEC Chemistry: What is the correct IUPAC systematic name for the organic molecular structure represented by: CH₃-CH₂-CO-CH₃?",
    options: [
      "A. Butan-2-one",
      "B. Butan-3-one",
      "C. Propanone",
      "D. Methyl ethyl ketone"
    ],
    answer: "A. Butan-2-one"
  },
  {
    question: "WAEC Chemistry: According to the molecular orbital layout and electron domain repulsion rules, what is the exact molecular geometry and bond angle of a sulfur (IV) oxide (SO₂) molecule?",
    options: [
      "A. Linear, 180°",
      "B. V-shaped / Bent, approximately 119°",
      "C. Trigonal planar, 120°",
      "D. Tetrahedral, 109.5°"
    ],
    answer: "B. V-shaped / Bent, approximately 119°"
  },
  {
    question: "WAEC Chemistry: Calculate the total quantity of heat released when 100 cm³ of 0.50 mol/dm³ Hydrochloric acid (HCl) is completely neutralized by an excess solution of Sodium Hydroxide (NaOH). [Standard enthalpy of neutralization = -57.3 kJ/mol]",
    options: [
      "A. -2.865 kJ",
      "B. -5.730 kJ",
      "C. -28.650 kJ",
      "D. -1.146 kJ"
    ],
    answer: "A. -2.865 kJ"
  },
  {
    question: "WAEC Chemistry: During a qualitative analysis routine, a salt sample forms a reddish-brown gas on treatment with hot, concentrated H₂SO₄. The gas darkens significantly upon the addition of copper turnings. This observation confirms the presence of:",
    options: [
      "A. Cl⁻ ions",
      "B. NO₃⁻ ions",
      "C. SO₄²⁻ ions",
      "D. CO₃²⁻ ions"
    ],
    answer: "B. NO₃⁻ ions"
  },
  {
    question: "WAEC Chemistry: What is the correct systematic IUPAC name for the ester compound represented by the organic formula: CH₃-CH₂-COO-CH(CH₃)₂?",
    options: [
      "A. Isopropyl propanoate",
      "B. Propyl isobutyrate",
      "C. Ethyl isopropanoate",
      "D. Isopropyl ethanoate"
    ],
    answer: "A. Isopropyl propanoate"
  },
  {
    question: "WAEC Chemistry: Which of the following particulate components or parameters dictates the relative strength of metallic bonding down a group in the periodic table?",
    options: [
      "A. The total number of protons increases while the valence cloud vanishes",
      "B. The atomic radius increases, decreasing the electrostatic attraction between the nucleus and the delocalized electron sea",
      "C. The ionization energy increases sharply, preventing the formation of localized cations",
      "D. The number of core interior valence shells remains completely unchanged"
    ],
    answer: "B. The atomic radius increases, decreasing the electrostatic attraction between the nucleus and the delocalized electron sea"
  },
  {
    question: "WAEC Chemistry: Calculate the mass of anhydrous Sodium Carbonate (Na₂CO₃) required to prepare exactly 500 cm³ of a 0.10 mol/dm³ standard analytical solution. [Na = 23, C = 12, O = 16]",
    options: [
      "A. 5.30 grams",
      "B. 10.60 grams",
      "C. 2.65 grams",
      "D. 1.06 grams"
    ],
    answer: "A. 5.30 grams"
  },
  {
    question: "WAEC Chemistry: The industrial manufacture of Trioxonitrate (V) acid via the Ostwald Process involves the catalytic oxidation of ammonia gas over a catalyst layer composed of:",
    options: [
      "A. Platinum-rhodium gauze wire",
      "B. Finely divided iron loops",
      "C. Vanadium (V) Oxide blocks",
      "D. Activated copper filings"
    ],
    answer: "A. Platinum-rhodium gauze wire"
  },
  {
    question: "WAEC Chemistry: What type of organic reaction mechanism occurs when ethene gas is treated with hydrogen gas at 180°C in the presence of a finely divided nickel catalyst?",
    options: [
      "A. Nucleophilic substitution",
      "B. Electrophilic addition",
      "C. Free radical substitution",
      "D. Elimination reaction"
    ],
    answer: "B. Electrophilic addition"
  },
  {
    question: "WAEC Chemistry: A sample of hard municipal water forms scum with soap and cannot be softened by simple boiling. The addition of which chemical compound will effectively remove this permanent hardness?",
    options: [
      "A. Calcium hydroxide (Slaked lime)",
      "B. Sodium Trioxocarbonate (IV) (Washing soda)",
      "C. Alum crystals",
      "D. Hydrochloric acid lines"
    ],
    answer: "B. Sodium Trioxocarbonate (IV) (Washing soda)"
  },
  {
    question: "WAEC Chemistry: Which of the following atomic orbital descriptions matches an element containing an unmatched unpaired electron configuration layout that makes it strongly paramagnetic?",
    options: [
      "A. Zinc atom in its ground state",
      "B. Iron (III) ion (Fe³⁺)",
      "C. Calcium atom in its ground state",
      "D. Copper (I) ion (Cu⁺)"
    ],
    answer: "B. Iron (III) ion (Fe³⁺)"
  },
  {
    question: "WAEC Chemistry: What is the exact oxidation number of Chlorine inside the household bleaching agent compound commonly known as Sodium Oxochlorate (I), NaOCl?",
    options: [
      "A. -1",
      "B. +1",
      "C. +3",
      "D. +5"
    ],
    answer: "B. +1"
  },
  {
    question: "WAEC Chemistry: The continuous industrial manufacture of Sodium Hydroxide via the electrolysis of brine using the mercury cathode cell is carefully designed to minimize:",
    options: [
      "A. The accidental mixing of chlorine gas with hydrogen and sodium hydroxide products",
      "B. The operational electrical resistance threshold across the baseline carbon block",
      "C. The total quantity of electricity consumed during anodic oxidation",
      "D. The sudden sublimation breakdown of the salt crystals"
    ],
    answer: "A. The accidental mixing of chlorine gas with hydrogen and sodium hydroxide products"
  },
  {
    question: "WAEC Chemistry: Calculate the relative molecular mass of a volatile gas if exactly 5.6 dm³ of the gas measured at standard temperature and pressure (STP) weighs 11.0 grams. [Molar Volume at STP = 22.4 dm³]",
    options: [
      "A. 44.0 g/mol",
      "B. 22.0 g/mol",
      "C. 32.0 g/mol",
      "D. 28.0 g/mol"
    ],
    answer: "A. 44.0 g/mol"
  },
  {
    question: "WAEC Chemistry: The treatment of a volatile oil polymer with hot hydrogen gas to convert liquid unsaturated vegetable fats into stable, solid structural compounds is known as:",
    options: [
      "A. Esterification",
      "B. Hydrogenation (Hardening of oils)",
      "C. Saponification markup",
      "D. Dehydrogenation split"
    ],
    answer: "B. Hydrogenation (Hardening of oils)"
  },
  {
    question: "WAEC Chemistry: Which of the following analytical indicators displays a bright pink color inside a basic or alkaline medium, while remaining completely colorless inside an acidic medium?",
    options: [
      "A. Methyl orange",
      "B. Phenolphthalein",
      "C. Litmus blue",
      "D. Bromothymol blue"
    ],
    answer: "B. Phenolphthalein"
  },
  {
    question: "WAEC Chemistry: What type of crystalline parameter describes an alloy composed of copper and zinc, which increases structural hardness and corrosion resistance over pure copper components?",
    options: [
      "A. Bronze",
      "B. Brass",
      "C. Duralumin",
      "D. Steel matrix"
    ],
    answer: "B. Brass"
  },
  {
    question: "WAEC Chemistry: According to Dalton's atomic theory and modern structural refinements, atoms of the same element that share the same atomic number but possess different numbers of neutrons are called:",
    options: [
      "A. Isomers",
      "B. Isotopes",
      "C. Allotropes",
      "D. Isobars"
    ],
    answer: "B. Isotopes"
  },
  {
    question: "WAEC Chemistry: The spontaneous absorption of moisture from the atmosphere by a solid substance to form an aqueous solution is a physical property known as:",
    options: [
      "A. Efflorescence",
      "B. Deliquescence",
      "C. Hygroscopy",
      "D. Sublimation"
    ],
    answer: "B. Deliquescence"
  },
  {
    question: "WAEC Chemistry: What is the correct systematic IUPAC name for the aromatic organic molecular structure represented by the formula: C₆H₅-OH?",
    options: [
      "A. Benzenol (Phenol)",
      "B. Benzyl alcohol",
      "C. Benzoic acid",
      "D. Toluene"
    ],
    answer: "A. Benzenol (Phenol)"
  },
  {
    question: "WAEC Chemistry: Calculate the percentage by mass of Water of crystallization present inside a pure crystal sample of washing soda, Na₂CO₃·10H₂O. [Na = 23, C = 12, O = 16, H = 1]",
    options: [
      "A. 62.9%",
      "B. 37.1%",
      "C. 53.3%",
      "D. 46.7%"
    ],
    answer: "A. 62.9%"
  },
  {
    question: "WAEC Chemistry: The structural processing technique where heavy alkane chains are heated with a catalyst to realign their configurations into branched or cyclic structures to boost petrol octane ratings is:",
    options: [
      "A. Catalytic cracking",
      "B. Reforming",
      "C. Alkylation",
      "D. Saponification"
    ],
    answer: "B. Reforming"
  },
  {
    question: "WAEC Chemistry: Which of the following particulate emissions displays a relative structural mass of 1/1840 of a proton and carries a single units of negative electrical charge?",
    options: [
      "A. Alpha particle",
      "B. Beta particle (Electron)",
      "C. Positron emission",
      "D. Neutron ray"
    ],
    answer: "B. Beta particle (Electron)"
  },
  {
    question: "WAEC Chemistry: An equilibrium reaction is treated with an increased temperature condition. If the forward process is strongly endothermic, Le Chatelier's guidelines dictate that the equilibrium position will:",
    options: [
      "A. Shift to the right, increasing the total yield of products",
      "B. Shift to the left, favoring the generation of reactants",
      "C. Remain completely stationary because temperature does not affect endothermic loops",
      "D. Cause the value of the equilibrium constant (Kc) to collapse to zero"
    ],
    answer: "A. Shift to the right, increasing the total yield of products"
  },
{
    question: "WAEC Chemistry: The gas that turns lime water milky is:",
    options: ["A. Oxygen", "B. Nitrogen", "C. Carbon dioxide", "D. Hydrogen"],
    answer: "C. Carbon dioxide"
},
{
    question: "WAEC Chemistry: The oxidation state of oxygen in most oxides is:",
    options: ["A. +1", "B. -1", "C. -2", "D. +2"],
    answer: "C. -2"
},
{
    question: "WAEC Chemistry: Which of the following elements has the highest electron affinity?",
    options: ["A. Chlorine", "B. Fluorine", "C. Bromine", "D. Iodine"],
    answer: "A. Chlorine"
},
{
    question: "WAEC Chemistry: What type of bond is formed when electrons are shared equally between two non-metal atoms?",
    options: ["A. Ionic bond", "B. Covalent bond", "C. Metallic bond", "D. Dative bond"],
    answer: "B. Covalent bond"
},
{
    question: "WAEC Chemistry: The universal standard temperature and pressure (STP) volume occupied by 1 mole of any gas is:",
    options: ["A. 11.2 dm³", "B. 22.4 dm³", "C. 44.8 dm³", "D. 2.24 dm³"],
    answer: "B. 22.4 dm³"
},
{
    question: "WAEC Chemistry: Which of the following particulate components of an atom carries a positive charge?",
    options: ["A. Electron", "B. Neutron", "C. Proton", "D. Positron"],
    answer: "C. Proton"
},
{
    question: "WAEC Chemistry: The process of separation that depends on the difference in boiling points of the components of a mixture is:",
    options: ["A. Filtration", "B. Evaporation", "C. Fractional distillation", "D. Chromatography"],
    answer: "C. Fractional distillation"
},
{
    question: "WAEC Chemistry: Atoms of the same element with the same atomic number but different mass numbers are called:",
    options: ["A. Allotropes", "B. Isomers", "C. Isotopes", "D. Polymers"],
    answer: "C. Isotopes"
},
{
    question: "WAEC Chemistry: What is the IUPAC name for CH₃CH₂CH₂OH?",
    options: ["A. Propan-1-ol", "B. Ethanol", "C. Butan-1-ol", "D. Propanone"],
    answer: "A. Propan-1-ol"
},
{
    question: "WAEC Chemistry: The transition of a substance directly from the solid state to the gaseous state without liquefying is termed:",
    options: ["A. Evaporation", "B. Sublimation", "C. Condentation", "D. Melting"],
    answer: "B. Sublimation"
},
{
    question: "WAEC Chemistry: Which of the following is an example of an unsaturated hydrocarbon?",
    options: ["A. Methane", "B. Ethane", "C. Ethene", "D. Propane"],
    answer: "C. Ethene"
},
{
    question: "WAEC Chemistry: An element with electronic configuration 2, 8, 7 belongs to which group in the periodic table?",
    options: ["A. Group 2", "B. Group 5", "C. Group 7", "D. Group 8"],
    answer: "C. Group 7"
},
{
    question: "WAEC Chemistry: What is the molecular formula of the first member of the alkyne series?",
    options: ["A. CH₄", "B. C₂H₄", "C. C₂H₂", "D. C₃H₄"],
    answer: "C. C₂H₂"
},
{
    question: "WAEC Chemistry: The dynamic shift in chemical equilibrium caused by changes in temperature, pressure, or concentration is governed by:",
    options: ["A. Le Chatelier's Principle", "B. Avogadro's Law", "C. Faraday's Law", "D. Hund's Rule"],
    answer: "A. Le Chatelier's Principle"
},
{
    question: "WAEC Chemistry: Calculate the number of moles in 20 grams of Sodium Hydroxide (NaOH). [Na=23, O=16, H=1]",
    options: ["A. 0.5 moles", "B. 1.0 mole", "C. 2.0 moles", "D. 0.25 moles"],
    answer: "A. 0.5 moles"
},
{
    question: "WAEC Chemistry: Which of the following indicators turns red in an acidic medium?",
    options: ["A. Phenolphthalein", "B. Methyl orange", "C. Litmus paper (blue)", "D. Turmeric"],
    answer: "C. Litmus paper (blue)"
},
{
    question: "WAEC Chemistry: The linkage present in fats and oils is an:",
    options: ["A. Amide linkage", "B. Ester linkage", "C. Ether linkage", "D. Peptide linkage"],
    answer: "B. Ester linkage"
},
{
    question: "WAEC Chemistry: Hardness of water that can be removed by simple boiling is caused by the presence of:",
    options: ["A. Calcium tetraoxosulfate (VI)", "B. Magnesium chloride", "C. Calcium hydrogentrioxocarbonate (IV)", "D. Sodium chloride"],
    answer: "C. Calcium hydrogentrioxocarbonate (IV)"
},
{
    question: "WAEC Chemistry: According to Faraday's First Law of Electrolysis, the mass (m) of a substance discharged at an electrode is proportional to:",
    options: ["A. Temperature", "B. Quantity of electricity (Q)", "C. Volume of electrolyte", "D. Resistance"],
    answer: "B. Quantity of electricity (Q)"
},
{
    question: "WAEC Chemistry: Which of the following dilute acids will not release hydrogen gas when reacted with reactive metals?",
    options: ["A. Hydrochloric acid", "B. Tetraoxosulfate (VI) acid", "C. Trioxonitrate (V) acid", "D. Ethanoic acid"],
    answer: "C. Trioxonitrate (V) acid"
},
{
    question: "WAEC Chemistry: The oxidation state of sulfur in H₂SO₄ is:",
    options: ["A. +2", "B. +4", "C. +6", "D. -2"],
    answer: "C. +6"
},
{
    question: "WAEC Chemistry: The catalyst used in the industrial manufacturing of ammonia via the Haber Process is finely divided:",
    options: ["A. Platinum", "B. Nickel", "C. Iron", "D. Copper"],
    answer: "C. Iron"
},
{
    question: "WAEC Chemistry: Which of the following properties decreases down a group in the periodic table?",
    options: ["A. Atomic radius", "B. Ionic radius", "C. Ionization energy", "D. Electropositivity"],
    answer: "C. Ionization energy"
},
{
    question: "WAEC Chemistry: The fundamental process responsible for the production of ethanol from starchy foods is:",
    options: ["A. Saponification", "B. Esterification", "C. Fermentation", "D. Hydrolysis"],
    answer: "C. Fermentation"
},
{
    question: "WAEC Chemistry: What type of oxide is Carbon (II) Oxide (CO)?",
    options: ["A. Acidic oxide", "B. Basic oxide", "C. Neutral oxide", "D. Amphoteric oxide"],
    answer: "C. Neutral oxide"
},
{
    question: "WAEC Chemistry: The main ore from which aluminum is extracted commercially is:",
    options: ["A. Hematite", "B. Bauxite", "C. Cassiterite", "D. Galena"],
    answer: "B. Bauxite"
},
{
    question: "WAEC Chemistry: Which of the following laws states that equal volumes of gases at the same temperature and pressure contain equal numbers of molecules?",
    options: ["A. Boyle's Law", "B. Charles's Law", "C. Avogadro's Law", "D. Dalton's Law"],
    answer: "C. Avogadro's Law"
},
{
    question: "WAEC Chemistry: The spontaneous boiling point elevation and freezing point depression are examples of:",
    options: ["A. Empirical properties", "B. Colligative properties", "C. Periodic properties", "D. Allotropic properties"],
    answer: "B. Colligative properties"
},
{
    question: "WAEC Chemistry: Hydrolysis of sodium ethanoate produces a solution that is:",
    options: ["A. Acidic", "B. Alkaline", "C. Neutral", "D. Amphoteric"],
    answer: "B. Alkaline"
},
{
    question: "WAEC Chemistry: The property of an element existing in two or more distinct structural forms in the same physical state is called:",
    options: ["A. Isomerism", "B. Allotropy", "C. Polymerism", "D. Isotopy"],
    answer: "B. Allotropy"
},
{
    question: "WAEC Chemistry: Calculate the empirical formula of a compound containing 40.0% Carbon, 6.7% Hydrogen, and 53.3% Oxygen. [C=12, H=1, O=16]",
    options: ["A. CHO", "B. CH₂O", "C. CHO₂", "D. C₂H₂O"],
    answer: "B. CH₂O"
},
{
    question: "WAEC Chemistry: The raw materials required for the manufacturing of soap (saponification) are:",
    options: ["A. Alcohol and acid", "B. Fat/oil and caustic alkali", "C. Hydrocarbon and water", "D. Ester and water"],
    answer: "B. Fat/oil and caustic alkali"
},
{
    question: "WAEC Chemistry: Which of the following gases is highly poisonous due to its capacity to bind firmly with blood hemoglobin?",
    options: ["A. Carbon (IV) Oxide", "B. Carbon (II) Oxide", "C. Sulfur (IV) Oxide", "D. Methane"],
    answer: "B. Carbon (II) Oxide"
},
{
    question: "WAEC Chemistry: The functional group present in alkanoic acids is the:",
    options: ["A. Hydroxyl group", "B. Carboxyl group", "C. Carbonyl group", "D. Ester link"],
    answer: "B. Carboxyl group"
},
{
    question: "WAEC Chemistry: What volume of 0.1 M HCl would completely neutralize 25 cm³ of 0.1 M NaOH?",
    options: ["A. 12.5 cm³", "B. 25.0 cm³", "C. 50.0 cm³", "D. 5.0 cm³"],
    answer: "B. 25.0 cm³"
},
{
    question: "WAEC Chemistry: The localized atomic orbital configuration parameter that dictates that electrons fill lower energy levels first is the:",
    options: ["A. Hund's Rule", "B. Aufbau Principle", "C. Pauli Exclusion Principle", "D. Kinetic Theory"],
    answer: "B. Aufbau Principle"
},
{
    question: "WAEC Chemistry: Zinc is coated onto iron sheets to prevent rusting through an administrative engineering technique called:",
    options: ["A. Saponification", "B. Vulcanization", "C. Galvanization", "D. Hydrogenation"],
    answer: "C. Galvanization"
},
{
    question: "WAEC Chemistry: Which of the following particles has a relative mass of almost zero?",
    options: ["A. Alpha particle", "B. Proton", "C. Electron", "D. Neutron"],
    answer: "C. Electron"
},
{
    question: "WAEC Chemistry: Water has an unusually high boiling point compared to other hydrides of group 6 elements due to the presence of:",
    options: ["A. Covalent bonds", "B. Hydrogen bonds", "C. Ionic bonds", "D. Van der Waals forces"],
    answer: "B. Hydrogen bonds"
},{
    question: "WAEC Chemistry: The heat change that occurs when one mole of a compound is formed from its constituent elements under standard conditions is called enthalpy of:",
    options: ["A. Combustion", "B. Neutralization", "C. Formation", "D. Solution"],
    answer: "C. Formation"
},
{
    question: "WAEC Chemistry: Which of the following elements has the electronic configuration 1s² 2s² 2p⁶ 3s² 3p¹?",
    options: ["A. Sodium", "B. Magnesium", "C. Aluminium", "D. Silicon"],
    answer: "C. Aluminium"
},
{
    question: "WAEC Chemistry: Liquid air can be separated into its constituent gases like Nitrogen and Oxygen through:",
    options: ["A. Filtration", "B. Fractional distillation", "C. Chromatography", "D. Decantation"],
    answer: "B. Fractional distillation"
},
{
    question: "WAEC Chemistry: Which of the following compounds is responsible for the temporary hardness of water?",
    options: ["A. CaSO₄", "B. Ca(HCO₃)₂", "C. MgSO₄", "D. CaCl₂"],
    answer: "B. Ca(HCO₃)₂"
},
{
    question: "WAEC Chemistry: The catalyst used in the industrial hydrogenation of vegetable oils to produce margarine is finely divided:",
    options: ["A. Platinum", "B. Copper", "C. Nickel", "D. Iron"],
    answer: "C. Nickel"
},
{
    question: "WAEC Chemistry: What is the percentage by mass of Oxygen in Calcium Carbonate (CaCO₃)? [Ca = 40, C = 12, O = 16]",
    options: ["A. 12%", "B. 40%", "C. 48%", "D. 60%"],
    answer: "C. 48%"
},
{
    question: "WAEC Chemistry: Which of the following crystalline substances loses its water of crystallization when exposed to the atmosphere?",
    options: ["A. Deliquescent", "B. Hygroscopic", "C. Efflorescent", "D. Fluorescent"],
    answer: "C. Efflorescent"
},
{
    question: "WAEC Chemistry: The gas produced when dilute Hydrochloric acid reacts with Calcium Trioxocarbonate (IV) is:",
    options: ["A. Hydrogen", "B. Oxygen", "C. Carbon (IV) Oxide", "D. Chlorine"],
    answer: "C. Carbon (IV) Oxide"
},
{
    question: "WAEC Chemistry: What is the geometric shape of a methane (CH₄) molecule?",
    options: ["A. Linear", "B. Planar", "C. Tetrahedral", "D. Octahedral"],
    answer: "C. Tetrahedral"
},
{
    question: "WAEC Chemistry: The constant random movement of tiny particles suspended in a fluid, resulting from continuous bombardment by fast-moving molecules, is called:",
    options: ["A. Osmosis", "B. Diffusion", "C. Brownian motion", "D. Tyndall effect"],
    answer: "C. Brownian motion"
},
{
    question: "WAEC Chemistry: Which of the following types of radiation has the highest ionizing power?",
    options: ["A. Alpha particles", "B. Beta particles", "C. Gamma rays", "D. X-rays"],
    answer: "A. Alpha particles"
},
{
    question: "WAEC Chemistry: The primary organic product formed when ethanol is oxidized by excess acidified Potassium Heptaoxodichromate (VI) under reflux is:",
    options: ["A. Ethanal", "B. Ethanoic acid", "C. Ethene", "D. Ethyl ethanoate"],
    answer: "B. Ethanoic acid"
},
{
    question: "WAEC Chemistry: According to the kinetic theory of gases, the absolute temperature of a gas is a direct measure of its molecules' average:",
    options: ["A. Potential energy", "B. Kinetic energy", "C. Velocity", "D. Momentum"],
    answer: "B. Kinetic energy"
},
{
    question: "WAEC Chemistry: The salt that undergoes cationic hydrolysis in an aqueous solution to produce an acidic medium is:",
    options: ["A. NH₄Cl", "B. NaCl", "C. CH₃COONa", "D. K₂SO₄"],
    answer: "A. NH₄Cl"
},
{
    question: "WAEC Chemistry: Which of the following metals is extracted commercially by the electrolysis of its fused or molten oxide?",
    options: ["A. Iron", "B. Copper", "C. Aluminium", "D. Zinc"],
    answer: "C. Aluminium"
},
{
    question: "WAEC Chemistry: The standard chemical laboratory test reagent used to confirm the presence of Alkanals due to its mirror-forming silver reduction properties is:",
    options: ["A. Fehling's solution", "B. Tollen's reagent", "C. Lucas reagent", "D. Litmus paper"],
    answer: "B. Tollen's reagent"
},
{
    question: "WAEC Chemistry: Calculate the volume of 2.0 mol/dm³ stock Hydrochloric acid required to prepare 500 cm³ of a 0.5 mol/dm³ dilute solution.",
    options: ["A. 125 cm³", "B. 250 cm³", "C. 100 cm³", "D. 50 cm³"],
    answer: "A. 125 cm³"
},
{
    question: "WAEC Chemistry: The process by which rubber is heated with sulfur to make it harder, more elastic, and highly resistant to structural wear is called:",
    options: ["A. Polymerization", "B. Vulcanization", "C. Saponification", "D. Isomerization"],
    answer: "B. Vulcanization"
},
{
    question: "WAEC Chemistry: Which of the following gaseous pollutants is primarily responsible for the formation of localized acid rain?",
    options: ["A. Carbon (II) Oxide", "B. Sulfur (IV) Oxide", "C. Methane", "D. Hydrogen"],
    answer: "B. Sulfur (IV) Oxide"
},
{
    question: "WAEC Chemistry: An increase in temperature increases the rate of a chemical reaction fundamentally by increasing the:",
    options: ["A. Activation energy", "B. Frequency of effective collisions", "C. Surface area of reactants", "D. Total volume of products"],
    answer: "B. Frequency of effective collisions"
},
{
    question: "WAEC Chemistry: What type of salt is alum, KAl(SO₄)₂·12H₂O?",
    options: ["A. Normal salt", "B. Acid salt", "C. Basic salt", "D. Double salt"],
    answer: "D. Double salt"
},
{
    question: "WAEC Chemistry: The structural functional group that identifies the Alkanoate (Ester) homologous series family is:",
    options: ["A. -OH", "B. -COOH", "C. -COO-", "D. -CHO"],
    answer: "C. -COO-"
},
{
    question: "WAEC Chemistry: How many electrons are shared in a single structural molecule of Nitrogen gas (N₂)?",
    options: ["A. 2 electrons", "B. 4 electrons", "C. 6 electrons", "D. 8 electrons"],
    answer: "C. 6 electrons"
},
{
    question: "WAEC Chemistry: The most reactive group of metals in the periodic table, which must be stored under paraffin oil to prevent spontaneous atmospheric oxidation, is the:",
    options: ["A. Alkaline earth metals", "B. Halogens", "C. Alkali metals", "D. Transition metals"],
    answer: "C. Alkali metals"
},
{
    question: "WAEC Chemistry: What mass of Copper would be deposited by passing a current of 2.0 Amperes through a solution of CuSO₄ for 965 seconds? [Cu = 64, 1 Faraday = 96500 C]",
    options: ["A. 0.32 grams", "B. 0.64 grams", "C. 1.28 grams", "D. 3.20 grams"],
    answer: "B. 0.64 grams"
},
{
    question: "WAEC Chemistry: The chemical parameter that remains completely unchanged during the physical dilution of an aqueous analytical solution with distilled water is the:",
    options: ["A. Molarity", "B. Total volume", "C. Number of moles of solute", "D. Mass of solvent"],
    answer: "C. Number of moles of solute"
},
{
    question: "WAEC Chemistry: Which of the following statements is true regarding a spontaneous exothermic chemical reaction?",
    options: ["A. Enthalpy change (ΔH) is positive", "B. Heat is absorbed from the surroundings", "C. Enthalpy change (ΔH) is negative", "D. Activation energy is always zero"],
    answer: "C. Enthalpy change (ΔH) is negative"
},
{
    question: "WAEC Chemistry: What is the correct IUPAC systematic name for the compound CH₃CH(CH₃)CH=CH₂?",
    options: ["A. 2-methylbut-3-ene", "B. 3-methylbut-1-ene", "C. Isopentene", "D. Pent-1-ene"],
    answer: "B. 3-methylbut-1-ene"
},
{
    question: "WAEC Chemistry: The electrode potential behavior parameter dictates that the electrode where chemical reduction always occurs during electrochemical or electrolytic operation is the:",
    options: ["A. Anode", "B. Cathode", "C. Salt bridge", "D. Voltmeter"],
    answer: "B. Cathode"
},
{
    question: "WAEC Chemistry: Which of the following compounds has a giant covalent or network structure with an exceptionally high melting point?",
    options: ["A. Sodium Chloride", "B. Silicon Dioxide", "C. Carbon (IV) Oxide", "D. Water ice"],
    answer: "B. Silicon Dioxide"
},{
    question: "WAEC Chemistry: The property of some metals to be beaten into thin sheets without cracking or breaking is called:",
    options: ["A. Ductility", "B. Malleability", "C. Tensile strength", "D. Conductivity"],
    answer: "B. Malleability"
},
{
    question: "WAEC Chemistry: Which of the following particulate rays is identical to a helium nucleus containing two protons and two neutrons?",
    options: ["A. Alpha particle", "B. Beta particle", "C. Gamma ray", "D. X-ray"],
    answer: "A. Alpha particle"
},
{
    question: "WAEC Chemistry: The principal type of intermolecular attraction that must be overcome when liquid bromine boils is:",
    options: ["A. Hydrogen bonding", "B. Covalent bonding", "C. Van der Waals forces", "D. Ionic interactions"],
    answer: "C. Van der Waals forces"
},
{
    question: "WAEC Chemistry: What is the percentage by mass of Nitrogen in Ammonium Tetraoxosulfate (VI), (NH₄)₂SO₄? [N = 14, H = 1, S = 32, O = 16]",
    options: ["A. 10.6%", "B. 21.2%", "C. 14.0%", "D. 28.0%"],
    answer: "B. 21.2%"
},
{
    question: "WAEC Chemistry: The solution of a salt formed by a weak acid and a strong base will turn red litmus paper:",
    options: ["A. Blue", "B. Pink", "C. Colorless", "D. Yellow"],
    answer: "A. Blue"
},
{
    question: "WAEC Chemistry: The quantitative law which states that the rate of diffusion of a gas is inversely proportional to the square root of its density is:",
    options: ["A. Graham's Law", "B. Boyle's Law", "C. Charles's Law", "D. Dalton's Law"],
    answer: "A. Graham's Law"
},
{
    question: "WAEC Chemistry: Which of the following compounds will form a white precipitate when treated with excess aqueous ammonia solution?",
    options: ["A. Copper (II) Chloride", "B. Aluminium Chloride", "C. Zinc Chloride", "D. Iron (III) Chloride"],
    answer: "B. Aluminium Chloride"
},
{
    question: "WAEC Chemistry: The technical industrial name for the process used to concentrate copper ores by separating heavy minerals from lighter rock particles using water, oil, and air is:",
    options: ["A. Electrolytic refining", "B. Froth flotation", "C. Calcination", "D. Smelting"],
    answer: "B. Froth flotation"
},
{
    question: "WAEC Chemistry: What is the shape of an ammonia (NH₃) molecule based on electron pair repulsion?",
    options: ["A. Linear", "B. Trigonal planar", "C. Trigonal pyramidal", "D. Tetrahedral"],
    answer: "C. Trigonal pyramidal"
},
{
    question: "WAEC Chemistry: The dynamic temperature at which the vapor pressure of a liquid becomes exactly equal to the prevailing atmospheric pressure is called its:",
    options: ["A. Melting point", "B. Boiling point", "C. Evaporation threshold", "D. Critical point"],
    answer: "B. Boiling point"
},
{
    question: "WAEC Chemistry: Which of the following processes represents an oxidation reaction?",
    options: ["A. Cl₂ + 2e⁻ → 2Cl⁻", "B. Fe²⁺ → Fe³⁺ + e⁻", "C. Cu²⁺ + 2e⁻ → Cu", "D. 2H⁺ + 2e⁻ → H₂"],
    answer: "B. Fe²⁺ → Fe³⁺ + e⁻"
},
{
    question: "WAEC Chemistry: The major industrial source of alkanes, alkenes, and other lighter aromatic hydrocarbons is the fractional distillation of:",
    options: ["A. Coal tar", "B. Petroleum", "C. Natural gas", "D. Oil shale"],
    answer: "B. Petroleum"
},
{
    question: "WAEC Chemistry: The structural phenomenon where two or more compounds have the same molecular formula but different arrangements of atoms in space is called:",
    options: ["A. Stereoisomerism", "B. Allotropy", "C. Polymerization", "D. Homology"],
    answer: "A. Stereoisomerism"
},
{
    question: "WAEC Chemistry: What is the final product formed when ethene gas is bubbled through an aqueous solution of acidified Potassium Tetraoxomanganate (VII)?",
    options: ["A. Ethanol", "B. Ethane-1,2-diol", "C. Ethanoic acid", "D. Epoxyethane"],
    answer: "B. Ethane-1,2-diol"
},
{
    question: "WAEC Chemistry: The radioactive decay sequence parameters dictate that when an atom emits a single beta particle, its atomic number:",
    options: ["A. Decreases by 1", "B. Increases by 1", "C. Decreases by 2", "D. Remains unchanged"],
    answer: "B. Increases by 1"
},
{
    question: "WAEC Chemistry: Calculate the mass of Calcium Carbonate (CaCO₃) required to produce 5.6 dm³ of Carbon (IV) oxide at STP. [Ca = 40, C = 12, O = 16, Molar Volume at STP = 22.4 dm³]",
    options: ["A. 12.5 grams", "B. 25.0 grams", "C. 50.0 grams", "D. 10.0 grams"],
    answer: "A. 12.5 grams"
},
{
    question: "WAEC Chemistry: The chemical reaction between an alkanoic acid and an alkanol in the presence of concentrated H₂SO₄ catalyst yields a sweet-smelling compound through:",
    options: ["A. Hydrolysis", "B. Saponification", "C. Esterification", "D. Neutralization"],
    answer: "C. Esterification"
},
{
    question: "WAEC Chemistry: Which of the following solutions will have the highest electrical conductivity at the same molar concentration?",
    options: ["A. Ethanoic acid", "B. Hydrochloric acid", "C. Glucose solution", "D. Ammonia water"],
    answer: "B. Hydrochloric acid"
},
{
    question: "WAEC Chemistry: The industrial gas that is commonly manufactured through the destructive distillation of coal is:",
    options: ["A. Water gas", "B. Coal gas", "C. Producer gas", "D. Natural gas"],
    answer: "B. Coal gas"
},
{
    question: "WAEC Chemistry: What is the maximum number of electrons that can comfortably occupy the third (M) principal shell of an atom?",
    options: ["A. 8 electrons", "B. 18 electrons", "C. 32 electrons", "D. 2 electrons"],
    answer: "B. 18 electrons"
},
{
    question: "WAEC Chemistry: The thermodynamic parameter that must always be negative for a chemical process or reaction to be completely spontaneous is change in:",
    options: ["A. Enthalpy (ΔH)", "B. Entropy (ΔS)", "C. Free Energy (ΔG)", "D. Internal Energy (ΔU)"],
    answer: "C. Free Energy (ΔG)"
},
{
    question: "WAEC Chemistry: Which of the following standard gaseous drying agents is used exclusively to dry Ammonia gas?",
    options: ["A. Concentrated H₂SO₄", "B. Fused Calcium Chloride", "C. Calcium Oxide (Quicklime)", "D. Phosphorus (V) Oxide"],
    answer: "C. Calcium Oxide (Quicklime)"
},
{
    question: "WAEC Chemistry: The chemical element used as the international baseline standard for assigning relative atomic mass scales is:",
    options: ["A. Hydrogen-1", "B. Oxygen-16", "C. Carbon-12", "D. Helium-4"],
    answer: "C. Carbon-12"
},
{
    question: "WAEC Chemistry: What is the structural relationship between graphite and diamond?",
    options: ["A. They are structural isomers", "B. They are allotropes of carbon", "C. They are isotopes of carbon", "D. They are distinct polymers"],
    answer: "B. They are allotropes of carbon"
},
{
    question: "WAEC Chemistry: The dynamic process whereby a gas escapes through a tiny pinhole aperture from a high-pressure zone into an evacuated space is termed:",
    options: ["A. Diffusion", "B. Effusion", "C. Osmosis", "D. Sublimation"],
    answer: "B. Effusion"
},
{
    question: "WAEC Chemistry: Calculate the oxidation state of Chromium in the Heptaoxodichromate (VI) ion, Cr₂O₇²⁻.",
    options: ["A. +3", "B. +6", "C. +7", "D. +4"],
    answer: "B. +6"
},
{
    question: "WAEC Chemistry: The chemical test configuration where a sample solution forms a blood-red coloration upon adding Potassium Thiocyanate solution confirms the presence of:",
    options: ["A. Fe²⁺ ions", "B. Fe³⁺ ions", "C. Cu²⁺ ions", "D. Al³⁺ ions"],
    answer: "B. Fe³⁺ ions"
},
{
    question: "WAEC Chemistry: Which of the following compounds exhibits strong hydrogen bonding between its independent structural units?",
    options: ["A. Hydrogen Chloride (HCl)", "B. Hydrogen Fluoride (HF)", "C. Hydrogen Sulfide (H₂S)", "D. Methane (CH₄)"],
    answer: "B. Hydrogen Fluoride (HF)"
},
{
    question: "WAEC Chemistry: The primary industrial catalyst utilized inside the catalytic chamber during the manufacture of Tetraoxosulfate (VI) acid by the Contact Process is:",
    options: ["A. Finely divided iron", "B. Vanadium (V) Oxide", "C. Platinum gauze", "D. Nickel metal"],
    answer: "B. Vanadium (V) Oxide"
},
{
    question: "WAEC Chemistry: What is the systematic IUPAC name for the organic molecular structure HC≡C-CH(CH₃)₂?",
    options: ["A. 3-methylbut-1-yne", "B. Isopentyne", "C. 2-methylbut-3-yne", "D. Pent-1-yne"],
    answer: "A. 3-methylbut-1-yne"
}],
  Physics: [ {
    question: "WAEC Physics: Which of the following quantities is a vector quantity?",
    options: ["A. Speed", "B. Distance", "C. Displacement", "D. Mass"],
    answer: "C. Displacement"
},
{
    question: "WAEC Physics: An object is placed 15cm in front of a concave mirror of focal length 10cm. Find the image position.",
    options: ["A. 20cm", "B. 30cm", "C. 45cm", "D. 60cm"],
    answer: "B. 30cm"
},
{
    question: "WAEC Physics: Calculate the work done when a force of 50N moves a block through a distance of 4m in the direction of the force.",
    options: ["A. 12.5 J", "B. 46 J", "C. 54 J", "D. 200 J"],
    answer: "D. 200 J"
},
{
    question: "WAEC Physics: The unit of electric current is the:",
    options: ["A. Volt", "B. Ohm", "C. Ampere", "D. Watt"],
    answer: "C. Ampere"
},
{
    question: "WAEC Physics: Sound waves travel fastest through which of the following media?",
    options: ["A. Vacuum", "B. Air", "C. Water", "D. Steel"],
    answer: "D. Steel"
},
{
    question: "WAEC Physics: The instrument used to measure atmospheric pressure is the:",
    options: ["A. Thermometer", "B. Hydrometer", "C. Barometer", "D. Anemometer"],
    answer: "C. Barometer"
},
{
    question: "WAEC Physics: Acceleration is defined as the rate of change of:",
    options: ["A. Distance", "B. Displacement", "C. Velocity", "D. Speed"],
    answer: "C. Velocity"
},
{
    question: "WAEC Physics: The phenomenon where light waves bend as they pass from one medium to another of different optical density is called:",
    options: ["A. Reflection", "B. Refraction", "C. Diffraction", "D. Polarization"],
    answer: "B. Refraction"
},
{
    question: "WAEC Physics: Which of the following laws states that the extension of an elastic material is directly proportional to the applied load, provided the elastic limit is not exceeded?",
    options: ["A. Newton's Law", "B. Boyle's Law", "C. Hooke's Law", "D. Ohm's Law"],
    answer: "C. Hooke's Law"
},
{
    question: "WAEC Physics: A car accelerates uniformly from rest at 4 m/s² for 5 seconds. Calculate its final velocity.",
    options: ["A. 0.8 m/s", "B. 9 m/s", "C. 20 m/s", "D. 50 m/s"],
    answer: "C. 20 m/s"
},
{
    question: "WAEC Physics: The heat required to change the state of a substance from solid to liquid at a constant temperature is known as latent heat of:",
    options: ["A. Vaporization", "B. Fusion", "C. Sublimation", "D. Condensation"],
    answer: "B. Fusion"
},
{
    question: "WAEC Physics: The primary colors of light are:",
    options: ["A. Red, Yellow, Blue", "B. Red, Green, Blue", "C. Cyan, Magenta, Yellow", "D. Red, Orange, Green"],
    answer: "B. Red, Green, Blue"
},
{
    question: "WAEC Physics: Which of the following instruments is used to measure the relative density of a liquid?",
    options: ["A. Hygrometer", "B. Hydrometer", "C. Barometer", "D. Manometer"],
    answer: "B. Hydrometer"
},
{
    question: "WAEC Physics: Three resistors of values 2Ω, 3Ω, and 6Ω are connected in parallel. Calculate their effective resistance.",
    options: ["A. 11Ω", "B. 5Ω", "C. 1Ω", "D. 0.5Ω"],
    answer: "C. 1Ω"
}, {
    "question": "A particle moves along a straight line such that its displacement x at time t is given by x = 2t^3 - 9t^2 + 12t + 4. Find the acceleration of the particle when its velocity is momentarily zero.",
    "options": ["-6 m/s^2", "6 m/s^2", "-18 m/s^2", "18 m/s^2"],
    "answer": "-6 m/s^2"
  },
  {
    "question": "A uniform ladder of mass 20 kg and length 10 m rests against a smooth vertical wall with its lower end on a rough horizontal floor. If the ladder is on the point of slipping when it is inclined at 60 degrees to the horizontal, calculate the coefficient of static friction between the ladder and the floor.",
    "options": ["0.289", "0.577", "0.333", "0.433"],
    "answer": "0.289"
  },
  {
    "question": "A satellite of mass m revolves round the earth in a circular orbit of radius r. If the mass of the earth is M and G is the universal gravitational constant, what is the total mechanical energy of the satellite?",
    "options": ["-GMm/2r", "GMm/2r", "-GMm/r", "GMm/r"],
    "answer": "-GMm/2r"
  },
  {
    "question": "A piece of copper of mass 200g at 100°C is placed in a copper calorimeter of mass 50g containing 100g of water at 20°C. If the final steady temperature of the mixture is 30°C, calculate the specific heat capacity of copper. (Specific heat capacity of water = 4200 J/kgK)",
    "options": ["390 J/kgK", "420 J/kgK", "360 J/kgK", "400 J/kgK"],
    "answer": "390 J/kgK"
  },
  {
    "question": "An ideal gas at a pressure of 1.0 x 10^5 Pa and volume of 2.0 x 10^-3 m^3 is compressed adiabatically to one-fourth of its original volume. Calculate the final pressure of the gas. (Take the ratio of principal specific heat capacities, gamma = 1.4)",
    "options": ["6.96 x 10^5 Pa", "4.00 x 10^5 Pa", "2.64 x 10^5 Pa", "1.40 x 10^5 Pa"],
    "answer": "6.96 x 10^5 Pa"
  },
  {
    "question": "A progressive wave is represented by the equation y = 0.5 sin(200pi*t - 0.5pi*x), where x and y are in metres and t is in seconds. Determine the phase difference between two points separated by a distance of 1.5 m.",
    "options": ["0.75pi rad", "1.50pi rad", "0.50pi rad", "3.00pi rad"],
    "answer": "0.75pi rad"
  },
  {
    "question": "A diffraction grating with 500 lines per mm is illuminated normally by a monochromatic light of wavelength 6.0 x 10^-7 m. What is the total number of diffraction maxima that can be observed?",
    "options": "7",
    "options": ["7", "6", "3", "5"],
    "answer": "7"
  },
  {
    "question": "An object is placed in front of a convex lens of focal length 15 cm. If the image formed is real and three times the size of the object, find the distance of the object from the lens.",
    "options": ["20 cm", "10 cm", "30 cm", "45 cm"],
    "answer": "20 cm"
  },
  {
    "question": "Two point charges +4nC and -9nC are separated by a distance of 50 cm in air. At what distance from the +4nC charge along the line joining them is the net electric potential zero?",
    "options": ["20 cm", "15 cm", "25 cm", "30 cm"],
    "answer": "20 cm"
  },
  {
    "question": "A parallel-plate capacitor with air between the plates has a capacitance of 8 uF. What will be the capacitance if the distance between the plates is doubled and a dielectric medium of constant k = 6 is inserted between them?",
    "options": ["24 uF", "48 uF", "12 uF", "16 uF"],
    "answer": "24 uF"
  },
  {
    "question": "A galvanometer of resistance 50 ohms gives a full-scale deflection for a current of 2 mA. Calculate the value of the shunt resistance required to convert it into an ammeter reading up to 5 A.",
    "options": ["0.020 ohms", "0.050 ohms", "0.200 ohms", "0.500 ohms"],
    "answer": "0.020 ohms"
  },
  {
    "question": "A cell of e.m.f. E and internal resistance r is connected across a variable external resistor R. For what value of R is the power delivered to the external circuit a maximum?",
    "options": ["R = r", "R = 2r", "R = r/2", "R = 0"],
    "answer": "R = r"
  },
  {
    "question": "A straight wire of length 0.5 m carrying a current of 10 A is placed in a uniform magnetic field of flux density 0.4 T. If the wire experiences a force of 1.0 N, calculate the angle between the wire and the magnetic field.",
    "options": ["30 degrees", "45 degrees", "60 degrees", "90 degrees"],
    "answer": "30 degrees"
  },
  {
    "question": "An alternating voltage v = 282.8 sin(100pi*t) is applied across a pure inductor of inductance 0.5 H. Determine the r.m.s. value of the current flowing in the circuit.",
    "options": ["1.27 A", "2.00 A", "2.83 A", "0.90 A"],
    "answer": "1.27 A"
  },
  {
    "question": "In a series R-L-C circuit, the resistance is 30 ohms, inductive reactance is 80 ohms, and capacitive reactance is 40 ohms. Calculate the power factor of the circuit.",
    "options": ["0.60", "0.80", "0.50", "1.00"],
    "answer": "0.60"
  },
  {
    "question": "The work function of a certain metal is 2.3 eV. Calculate the threshold frequency for photoelectric emission from this metal. (Planck's constant, h = 6.63 x 10^-34 Js; 1 eV = 1.6 x 10^-19 J)",
    "options": ["5.55 x 10^14 Hz", "3.47 x 10^14 Hz", "6.21 x 10^14 Hz", "4.82 x 10^14 Hz"],
    "answer": "5.55 x 10^14 Hz"
  },
  {
    "question": "A radioactive sample has a half-life of 4 days. If the initial activity is 640 counts per minute, what will be the activity after 20 days?",
    "options": ["20 counts per minute", "32 counts per minute", "10 counts per minute", "40 counts per minute"],
    "answer": "20 counts per minute"
  },
  {
    "question": "Calculate the binding energy per nucleon of a helium nucleus (4_He_2) given that the mass of a proton is 1.007825 u, neutron is 1.008665 u, and the helium nucleus is 4.002603 u. (Take 1 u = 931.5 MeV)",
    "options": ["7.07 MeV", "28.30 MeV", "1.11 MeV", "8.50 MeV"],
    "answer": "7.07 MeV"
  },
  {
    "question": "A car accelerates uniformly from rest at 2 m/s^2 for 10 seconds, maintains a constant speed for 20 seconds, and then decelerates uniformly to rest in 5 seconds. Calculate the total distance covered by the car.",
    "options": ["550 m", "500 m", "600 m", "450 m"],
    "answer": "550 m"
  },
  {
    "question": "A body of mass 5 kg is suspended from the ceiling of a lift. Calculate the tension in the supporting string if the lift moves downward with an acceleration of 2 m/s^2. (Take g = 10 m/s^2)",
    "options": ["40 N", "60 N", "50 N", "10 N"],
    "answer": "40 N"
  },
  {
    "question": "A perfect gas expands reversibly at a constant temperature of 300 K from an initial volume of 1.0 x 10^-3 m^3 to a final volume of 3.0 x 10^-3 m^3. If the gas sample contains 0.2 moles, calculate the work done by the gas. (Universal gas constant, R = 8.31 J/molK)",
    "options": ["548 J", "164 J", "498 J", "329 J"],
    "answer": "548 J"
  },
  {
    "question": "A tuning fork of frequency 512 Hz sounds simultaneously with another fork of unknown frequency, producing 4 beats per second. When the unknown fork is loaded with a little wax, the beat frequency decreases to 2 beats per second. What is the initial frequency of the unknown fork?",
    "options": ["516 Hz", "508 Hz", "510 Hz", "514 Hz"],
    "answer": "516 Hz"
  },
  {
    "question": "An astronomical telescope has an objective lens of focal length 100 cm and an eyepiece of focal length 5 cm. If the telescope is focused for normal adjustment, calculate its magnifying power.",
    "options": ["20", "500", "105", "95"],
    "answer": "20"
  },
  {
    "question": "Two long parallel wires separated by a distance of 10 cm in air carry currents of 4 A and 6 A in opposite directions. Calculate the magnitude of the magnetic force per unit length acting between the wires. (Permeability of free space = 4pi x 10^-7 T m/A)",
    "options": ["4.8 x 10^-5 N/m", "2.4 x 10^-5 N/m", "9.6 x 10^-5 N/m", "1.2 x 10^-5 N/m"],
    "answer": "4.8 x 10^-5 N/m"
  },
  {
    "question": "In a photoelectric experiment, the stopping potential for photoelectrons emitted from a surface is found to be 1.5 V when light of a certain frequency is used. Determine the maximum kinetic energy of the emitted electrons.",
    "options": ["2.4 x 10^-19 J", "1.5 x 10^-19 J", "1.6 x 10^-19 J", "3.0 x 10^-19 J"],
    "answer": "2.4 x 10^-19 J"
  },{
    "question": "A projectile is launched from the ground with an initial velocity of 50 m/s at an angle of 30 degrees to the horizontal. Determine the radius of curvature of its trajectory at the highest point of its flight. (Take g = 10 m/s^2)",
    "options": ["187.5 m", "250.0 m", "216.5 m", "125.0 m"],
    "answer": "187.5 m"
  },
  {
    "question": "A solid sphere of mass 2 kg and radius 0.2 m rolls purely down an inclined plane of vertical height 7 m without slipping. Calculate the linear velocity of the sphere when it reaches the bottom of the incline. (Take g = 10 m/s^2)",
    "options": ["10 m/s", "14 m/s", "11.8 m/s", "8.4 m/s"],
    "answer": "10 m/s"
  },
  {
    "question": "A uniform steel wire of length 2.0 m and cross-sectional area 1.0 x 10^-6 m^2 is extended by 1.0 mm when a load is suspended from it. Calculate the energy stored in the wire. (Young's modulus for steel = 2.0 x 10^11 N/m^2)",
    "options": ["0.10 J", "0.20 J", "1.00 J", "0.05 J"],
    "answer": "0.10 J"
  },
  {
    "question": "A capillary tube of internal radius 0.25 mm is dipped vertically into a liquid of density 800 kg/m^3 and surface tension 0.05 N/m. If the contact angle is 0 degrees, calculate the height to which the liquid rises in the tube. (Take g = 10 m/s^2)",
    "options": ["5.0 cm", "2.5 cm", "1.25 cm", "10.0 cm"],
    "answer": "5.0 cm"
  },
  {
    "question": "A real gas undergoes a thermodynamic process where its volume changes from 2.0 m^3 to 5.0 m^3 at a constant pressure of 2.0 x 10^5 Pa, while 8.0 x 10^5 J of heat is supplied to the system. Determine the change in internal energy of the gas.",
    "options": ["2.0 x 10^5 J", "6.0 x 10^5 J", "1.4 x 10^6 J", "8.0 x 10^5 J"],
    "answer": "2.0 x 10^5 J"
  },
  {
    "question": "An engine operating on a Carnot cycle absorbs 5000 J of heat from a hot reservoir at 600 K and rejects heat to a cold reservoir at 300 K. Calculate the work done by the engine per cycle.",
    "options": ["2500 J", "5000 J", "1250 J", "3750 J"],
    "answer": "2500 J"
  },
  {
    "question": "The apparent frequency of a car horn dropping from 480 Hz to 420 Hz as it passes a stationary observer. If the velocity of sound in air is 340 m/s, calculate the speed of the moving car.",
    "options": ["22.7 m/s", "45.3 m/s", "15.2 m/s", "30.5 m/s"],
    "answer": "22.7 m/s"
  },
  {
    "question": "A sonometer wire of length 0.5 m emits a fundamental frequency of 256 Hz when stretched by a certain tension. If the length of the wire is decreased to 0.4 m and the tension is increased by 44%, determine the new fundamental frequency.",
    "options": ["384 Hz", "320 Hz", "288 Hz", "440 Hz"],
    "answer": "384 Hz"
  },
  {
    "question": "A compound microscope consists of an objective of focal length 1.0 cm and an eyepiece of focal length 5.0 cm. An object is placed 1.1 cm from the objective. If the final image is formed at the near point (25 cm), calculate the total separation between the lenses.",
    "options": ["15.17 cm", "11.00 cm", "16.00 cm", "14.17 cm"],
    "answer": "15.17 cm"
  },
  {
    "question": "A thin converging lens of focal length 20 cm is placed in contact with a diverging lens of focal length 30 cm. What is the power of the combined lens system?",
    "options": ["+1.67 D", "-1.67 D", "+5.00 D", "-5.00 D"],
    "answer": "+1.67 D"
  },
  {
    "question": "Two parallel metal plates separated by a distance of 4.0 mm have a potential difference of 120 V applied across them. Calculate the electric field intensity between the plates and the force acting on an electron placed there.",
    "options": ["3.0 x 10^4 V/m, 4.8 x 10^-15 N", "3.0 x 10^2 V/m, 4.8 x 10^-17 N", "1.2 x 10^4 V/m, 1.9 x 10^-15 N", "4.8 x 10^4 V/m, 3.2 x 10^-15 N"],
    "answer": "3.0 x 10^4 V/m, 4.8 x 10^-15 N"
  },
  {
    "question": "A network consists of three capacitors of capacitances 3 uF, 6 uF, and 9 uF. If the 3 uF and 6 uF capacitors are connected in series, and this combination is connected in parallel with the 9 uF capacitor, what is the effective capacitance?",
    "options": ["11.0 uF", "2.0 uF", "18.0 uF", "4.5 uF"],
    "answer": "11.0 uF"
  },
  {
    "question": "A potentiometer wire of length 100 cm has a resistance of 10 ohms. It is connected in series with a 2 V cell and a resistance box. If a balance length of 60 cm is obtained for a primary cell of e.m.f. 1.5 V, determine the resistance plugged into the resistance box. (Neglect internal resistance)",
    "options": ["-2.0 ohms", "2.0 ohms", "5.0 ohms", "0.0 ohms"],
    "answer": "2.0 ohms"
  },
  {
    "question": "Three resistors of 4 ohms, 6 ohms, and 12 ohms are connected in parallel across a 12 V battery of negligible internal resistance. Calculate the total current drawn from the battery.",
    "options": ["6 A", "2 A", "12 A", "4 A"],
    "answer": "6 A"
  },
  {
    "question": "A circular coil of 50 turns and radius 10 cm carries a current of 2 A. Calculate the magnitude of the magnetic flux density at the center of the coil. (Permeability of free space = 4pi x 10^-7 T m/A)",
    "options": ["6.28 x 10^-4 T", "1.26 x 10^-3 T", "3.14 x 10^-4 T", "6.28 x 10^-5 T"],
    "answer": "6.28 x 10^-4 T"
  },
  {
    "question": "A transformer has 500 turns in the primary coil and 2500 turns in the secondary coil. If the primary is connected to a 220 V AC supply and the efficiency of the transformer is 90%, calculate the output power when the primary current is 5 A.",
    "options": ["990 W", "1100 W", "5500 W", "4950 W"],
    "answer": "990 W"
  },
  {
    "question": "An alternating current circuit contains an inductor of 0.2 H and a capacitor of 20 uF connected in series. Calculate the resonant frequency of the circuit.",
    "options": ["79.6 Hz", "50.0 Hz", "159.2 Hz", "25.2 Hz"],
    "answer": "79.6 Hz"
  },
  {
    "question": "In an experiment on the photoelectric effect, light of frequency 8.0 x 10^14 Hz is incident on a metal surface. If the maximum kinetic energy of the emitted photoelectrons is 1.2 eV, determine the work function of the metal. (h = 6.63 x 10^-34 Js, 1 eV = 1.6 x 10^-19 J)",
    "options": "2.11 eV",
    "options": ["2.11 eV", "3.31 eV", "1.20 eV", "4.51 eV"],
    "answer": "2.11 eV"
  },
  {
    "question": "A hydrogen atom undergoes a transition from the n=4 energy level to the n=2 energy level. Calculate the wavelength of the emitted photon. (Rydberg constant, R = 1.097 x 10^7 m^-1)",
    "options": ["4.86 x 10^-7 m", "6.56 x 10^-7 m", "3.65 x 10^-7 m", "4.34 x 10^-7 m"],
    "answer": "4.86 x 10^-7 m"
  },
  {
    "question": "A radioactive isotope has a decay constant of 0.03465 per day. Calculate the fraction of the original radioactive nuclei that remains undecayed after 40 days.",
    "options": ["0.25", "0.50", "0.125", "0.0625"],
    "answer": "0.25"
  },
  {
    "question": "A body of mass 0.5 kg executes simple harmonic motion given by the displacement equation x = 0.2 sin(10t) where x is in meters and t is in seconds. Determine the maximum kinetic energy of the body.",
    "options": ["1.00 J", "0.20 J", "2.00 J", "0.50 J"],
    "answer": "1.00 J"
  },
  {
    "question": "A critical angle for a certain transparent medium relative to air is 42 degrees. Calculate the refractive index of the medium.",
    "options": ["1.49", "1.33", "1.52", "2.42"],
    "answer": "1.49"
  },
  {
    "question": "A local FM radio station broadcasts its signal at a frequency of 90.0 MHz. Calculate the momentum of a single photon emitted by the station's transmitter antenna. (Planck's constant, h = 6.63 x 10^-34 Js)",
    "options": ["1.99 x 10^-34 kg m/s", "5.97 x 10^-26 kg m/s", "2.21 x 10^-42 kg m/s", "1.99 x 10^-25 kg m/s"],
    "answer": "1.99 x 10^-34 kg m/s"
  },
  {
    "question": "An astronomical telescope has an objective lens of focal length F_o and eyepiece of focal length F_e. If it is adjusted so that the final image is formed at the least distance of distinct vision (D), what is its magnifying power?",
    "options": ["(F_o/F_e) * (1 + F_e/D)", "F_o/F_e", "(F_o/F_e) * (1 - F_e/D)", "(F_e/F_o) * (1 + F_o/D)"],
    "answer": "(F_o/F_e) * (1 + F_e/D)"
  },
  {
    "question": "Calculate the heat generated in a 5-ohm resistor when a steady current of 3 A flows through it for 4 minutes.",
    "options": ["10800 J", "180 J", "2700 J", "4500 J"],
    "answer": "10800 J"
  },{
    "question": "A particle of mass m is attached to a light string of length L and suspended from a fixed point. It is projected horizontally from its lowest position with a velocity v = sqrt(4gL). Determine the tension in the string at the exact instant the string becomes horizontal.",
    "options": ["2mg", "mg", "3mg", "4mg"],
    "answer": "2mg"
  },
  {
    "question": "A uniform cylinder of mass M and radius R is pulled along a rough horizontal surface by a horizontal force F applied at its topmost point. If the cylinder rolls without slipping, calculate the linear acceleration of its center of mass.",
    "options": ["4F / 3M", "2F / M", "F / M", "2F / 3M"],
    "answer": "4F / 3M"
  },
  {
    "question": "An ideal gas with a specific heat ratio gamma undergoes an adiabatic process where its pressure P varies with absolute temperature T according to the relation P^(1-gamma) * T^gamma = constant. If the gas is compressed to half its initial volume, by what factor does its root-mean-square (r.m.s.) speed change?",
    "options": ["2^((gamma-1)/2)", "2^(gamma-1)", "2^(gamma/2)", "2^(1-gamma)"],
    "answer": "2^((gamma-1)/2)"
  },
  {
    "question": "A composite rod consists of a steel section of length 1.0 m and a brass section of length 1.5 m joined end-to-end. Their cross-sectional areas are identical. If the free end of the steel section is maintained at 100°C and the free end of the brass section at 0°C, determine the steady-state temperature at the junction. (Thermal conductivity of steel = 50 W/mK, brass = 100 W/mK)",
    "options": ["25.0°C", "33.3°C", "50.0°C", "66.7°C"],
    "answer": "25.0°C"
  },
  {
    "question": "A small object of mass m is placed on the inner surface of a smooth hemispherical bowl of radius R. The bowl is rotated about its vertical axis of symmetry with a constant angular velocity omega. Find the angle theta that the radius vector to the object makes with the vertical when the object remains stationary relative to the bowl.",
    "options": ["cos^-1(g / (omega^2 * R))", "sin^-1(g / (omega^2 * R))", "cos^-1((omega^2 * R) / g)", "tan^-1((omega^2 * R) / g)"],
    "answer": "cos^-1(g / (omega^2 * R))"
  },
  {
    "question": "Two organ pipes, one open at both ends and the other closed at one end, yield 5 beats per second when sounding their fundamental frequencies together. If the closed pipe is 1.0 m long, calculate the two possible lengths of the open pipe. (Take the speed of sound in air = 340 m/s)",
    "options": ["1.94 m or 2.06 m", "0.97 m or 1.03 m", "1.85 m or 2.15 m", "0.48 m or 0.52 m"],
    "answer": "1.94 m or 2.06 m"
  },
  {
    "question": "A spaceship moving away from Earth at a speed of 0.6c fires a probe forward along its line of motion with a speed of 0.5c relative to the spaceship. Calculate the speed of the probe as measured by an observer on Earth.",
    "options": ["0.846c", "1.100c", "0.750c", "0.923c"],
    "answer": "0.846c"
  },
  {
    "question": "A plano-convex lens has a refractive index of 1.50 and a radius of curvature of 20 cm for its curved surface. A thin layer of water (refractive index = 1.33) is trapped between the flat surface of this lens and a horizontal plane mirror. Calculate the effective focal length of this combined system.",
    "options": ["20 cm", "40 cm", "15 cm", "30 cm"],
    "answer": "20 cm"
  },
  {
    "question": "An infinite line charge produces an electric field of 9.0 x 10^4 N/C at a perpendicular distance of 2.0 cm in air. Calculate the linear charge density of the line charge. (Take permittivity of free space epsilon_0 = 8.85 x 10^-12 F/m)",
    "options": ["1.0 x 10^-7 C/m", "2.0 x 10^-7 C/m", "4.5 x 10^-6 C/m", "5.0 x 10^-8 C/m"],
    "answer": "1.0 x 10^-7 C/m"
  },
  {
    "question": "A charged oil drop of radius 1.0 x 10^-6 m and density 880 kg/m^3 remains stationary in a vertical electric field produced by two parallel plates separated by 1.0 cm. If the potential difference between the plates is 360 V, calculate the number of excess electrons on the drop. (Take g = 10 m/s^2, e = 1.6 x 10^-19 C)",
    "options": ["6", "3", "12", "9"],
    "answer": "6"
  },
  {
    "question": "A circuit contains an AC source connected in series with a 50-ohm resistor, a 0.5 H inductor, and a 10 uF capacitor. If the source voltage is given by v = 200 sin(500t), calculate the phase angle between the total voltage and the current.",
    "options": ["36.9 degrees (voltage leads)", "36.9 degrees (current leads)", "53.1 degrees (voltage leads)", "0 degrees (in phase)"],
    "answer": "36.9 degrees (voltage leads)"
  },
  {
    "question": "A circular loop of wire of radius 5.0 cm and resistance 2.0 ohms is placed perpendicularly in a uniform magnetic field. If the magnetic flux density decreases uniformly from 0.8 T to 0.2 T in 0.3 seconds, calculate the magnitude of the induced current in the loop.",
    "options": ["7.85 mA", "15.70 mA", "3.93 mA", "2.36 mA"],
    "answer": "7.85 mA"
  },
  {
    "question": "An alpha particle and a proton are accelerated from rest through the same potential difference V. They then enter a uniform magnetic field perpendicularly. Calculate the ratio of the radius of the alpha particle's path to that of the proton's path (r_alpha / r_proton).",
    "options": ["sqrt(2) : 1", "2 : 1", "1 : 1", "1 : sqrt(2)"],
    "answer": "sqrt(2) : 1"
  },
  {
    "question": "In a Young's double-slit experiment, the slits are separated by 0.2 mm and the screen is placed 1.2 m away. When light of a certain wavelength is used, the distance between the central bright fringe and the third dark fringe is 9.0 mm. Determine the wavelength of the light.",
    "options": "600 nm",
    "options": ["600 nm", "500 nm", "450 nm", "750 nm"],
    "answer": "600 nm"
  },
  {
    "question": "The stopping potential for photoelectrons ejected from a metal surface is 3.0 V when illuminated by light of wavelength 300 nm. When the wavelength is changed to 400 nm, the stopping potential becomes 1.5 V. Calculate the work function of the metal. (Take hc = 1240 eV-nm)",
    "options": ["1.13 eV", "2.30 eV", "0.85 eV", "1.54 eV"],
    "answer": "1.13 eV"
  },
  {
    "question": "A radioactive sample initially contains N_0 nuclei of an isotope A which decays into a stable isotope B with a half-life of 6 hours. Calculate the ratio of the mass of B to the mass of A in the sample after exactly 18 hours.",
    "options": ["7 : 1", "8 : 1", "3 : 1", "1 : 7"],
    "answer": "7 : 1"
  },
  {
    "question": "A simple pendulum consists of a bob of mass m carrying a positive charge q. It oscillates with a period T in a vacuum. If a uniform vertical electric field E pointing downwards is turned on, what happens to the period of oscillation?",
    "options": ["Decreases", "Increases", "Remains unchanged", "Becomes chaotic"],
    "answer": "Decreases"
  },
  {
    "question": "A metallic sphere of radius 10 cm is charged to a potential of 900 V in a vacuum. Calculate the energy stored in the electric field surrounding the sphere. (Take 1 / (4*pi*epsilon_0) = 9.0 x 10^9 N m^2/C^2)",
    "options": ["4.5 x 10^-5 J", "9.0 x 10^-5 J", "2.25 x 10^-5 J", "4.5 x 10^-6 J"],
    "answer": "4.5 x 10^-5 J"
  },
  {
    "question": "A ballistic pendulum consists of a wooden block of mass 1.95 kg suspended by a light string. A bullet of mass 50 g traveling horizontally strikes the block and becomes embedded in it. If the block-bullet system swings up to a maximum vertical height of 20 cm, calculate the initial speed of the bullet. (Take g = 10 m/s^2)",
    "options": ["80 m/s", "40 m/s", "160 m/s", "20 m/s"],
    "answer": "80 m/s"
  },
  {
    "question": "A thermal power station operates at an efficiency of 35%. If the coal burned releases heat at a rate of 1000 MW, calculate the rate at which waste heat is rejected to the cooling towers.",
    "options": ["650 MW", "350 MW", "1000 MW", "525 MW"],
    "answer": "650 MW"
  },
  {
    "question": "A sound source moves at 40 m/s toward a solid vertical wall while emitting a sound wave of frequency 600 Hz. If the speed of sound in air is 340 m/s, determine the frequency of the echoes heard by a passenger sitting stationary inside the moving source vehicle.",
    "options": ["760 Hz", "680 Hz", "720 Hz", "640 Hz"],
    "answer": "760 Hz"
  },
  {
    "question": "An astronomical telescope has an objective lens of focal length 150 cm and an eyepiece of focal length 3.0 cm. The telescope is focused on a scale 5.0 m away from the objective lens. Calculate the distance between the two lenses if the final image is formed at infinity.",
    "options": ["171.4 cm", "153.0 cm", "147.0 cm", "214.3 cm"],
    "answer": "171.4 cm"
  },
  {
    "question": "Two long parallel conductors carry currents of I and 3I in the same direction. If the magnetic field strength at a point midway between them is 4.0 x 10^-5 T, what will be the field strength at that same point if the direction of the smaller current is reversed?",
    "options": ["8.0 x 10^-5 T", "4.0 x 10^-5 T", "2.0 x 10^-5 T", "1.2 x 10^-4 T"],
    "answer": "8.0 x 10^-5 T"
  },
  {
    "question": "A photon of frequency f undergoes a Compton collision with an electron at rest and is scattered through an angle of 90 degrees. If the frequency of the scattered photon is f', calculate the fractional change in frequency (f - f') / f.",
    "options": ["hf / (m_0 * c^2 + hf)", "hf / (m_0 * c^2)", "m_0 * c^2 / hf", "hf' / (m_0 * c^2)"],
    "answer": "hf / (m_0 * c^2 + hf)"
  },
  {
    "question": "A uniform thin disc of mass 4 kg and radius 0.5 m is rotating about its central axis at 120 rev/min. Calculate the torque required to bring the disc to rest in exactly 5 seconds.",
    "options": ["0.4pi N m", "0.2pi N m", "0.8pi N m", "0.1pi N m"],
    "answer": "0.4pi N m"
  },{
    "question": "A particle moves in a plane under a central force field such that its position vector r satisfies r x v = h (where h is a constant vector). If the radial acceleration is given by a_r = d^2r/dt^2 - r*(d_theta/dt)^2, show that for a circular orbit of radius R under an attractive inverse-square law F = -k/r^2, the orbital period T is proportional to which power of R?",
    "options": ["R^(3/2)", "R^2", "R^(1/2)", "R^3"],
    "answer": "R^(3/2)"
  },
  {
    "question": "A block of mass m is connected to two identical uncompressed springs of spring constant k on a smooth horizontal surface. The springs are fixed to walls at opposite ends. If the block is displaced by a distance x along the line of the springs and released, calculate the maximum velocity of the block.",
    "options": ["x * sqrt(2k / m)", "x * sqrt(k / m)", "x * sqrt(k / 2m)", "2x * sqrt(k / m)"],
    "answer": "x * sqrt(2k / m)"
  },
  {
    "question": "A vertical cylindrical vessel of cross-sectional area A contains a column of water of height h. A small orifice of area a (where a << A) is made at the bottom of the vessel. Neglecting viscosity, find the time taken for the water level to fall from h to h/4.",
    "options": ["(A / a) * sqrt(h / g)", "(A / a) * sqrt(2h / g)", "(2A / a) * sqrt(h / g)", "(A / 2a) * sqrt(h / g)"],
    "answer": "(A / a) * sqrt(h / g)"
  },
  {
    "question": "A cyclic thermodynamic engine works with 1 mole of an ideal monatomic gas. The process consists of an isobaric expansion from V to 2V at pressure P, an isochoric cooling to pressure P/2, and an adiabatic compression back to the initial state. Calculate the work done during the adiabatic compression pathway. (Take gamma = 5/3)",
    "options": ["1.5 * PV * (1 - 2^(1/3))", "1.5 * PV * (2^(2/3) - 1)", "PV * (1 - 2^(-2/3))", "2.5 * PV * (1 - 2^(1/3))"],
    "answer": "1.5 * PV * (1 - 2^(1/3))"
  },
  {
    "question": "An uninsulated cylinder contains an ideal gas at 300 K. A piston compresses the gas to 1/8th of its original volume so rapidly that no heat escapes during compression. If the temperature rises to 600 K, calculate the adiabatic index (gamma) of the gas.",
    "options": ["1.33", "1.40", "1.67", "1.50"],
    "answer": "1.33"
  },
  {
    "question": "A steel wire of length 1 m and mass 10 g is stretched with a tension of 400 N. If a tuning fork excites the wire into its third harmonic, determine the wavelength of the standing wave produced on the wire.",
    "options": ["0.67 m", "0.33 m", "2.00 m", "1.50 m"],
    "answer": "0.67 m"
  },
  {
    "question": "A train whistle emits sound at a frequency of 1000 Hz. If the train moves toward a vertical cliff at a speed of 34 m/s, calculate the frequency of the echo reflected from the cliff as heard by the train driver. (Speed of sound in air = 340 m/s)",
    "options": ["1222 Hz", "1100 Hz", "1200 Hz", "1111 Hz"],
    "answer": "1222 Hz"
  },
  {
    "question": "A thin layer of oil (refractive index = 1.45) floats on water (refractive index = 1.33). Monochromatic light of wavelength 580 nm shines normally on the oil film. Calculate the minimum non-zero thickness of the film required for destructive interference in the reflected light.",
    "options": ["200 nm", "100 nm", "290 nm", "145 nm"],
    "answer": "200 nm"
  },
  {
    "question": "An optical fiber consists of a core of refractive index 1.60 surrounded by a cladding of refractive index 1.44. Determine the maximum angle of acceptance (in air) for light to propagate through the fiber via total internal reflection.",
    "options": ["44.4 degrees", "30.0 degrees", "64.2 degrees", "23.6 degrees"],
    "answer": "44.4 degrees"
  },
  {
    "question": "Four point charges, each of magnitude +q, are placed at the four corners of a square of side length 'a'. Calculate the magnitude of the net electric field intensity at a point located at a distance 'a' directly above the center of the square.",
    "options": ["(4kq) / (3sqrt(3)a^2)", "(kq) / (a^2)", "(2sqrt(2)kq) / (3a^2)", "(8kq) / (5sqrt(5)a^2)"],
    "answer": "(4kq) / (3sqrt(3)a^2)"
  },
  {
    "question": "A solid conducting sphere of radius R carries a net charge of +Q. It is surrounded by a concentric, uncharged conducting spherical shell of inner radius 2R and outer radius 3R. Find the potential at a point distance 1.5R from the center.",
    "options": ["kQ / 2R", "2kQ / 3R", "5kQ / 6R", "kQ / 1.5R"],
    "answer": "5kQ / 6R"
  },
  {
    "question": "A 10 uF capacitor is charged to a potential difference of 50 V and then connected in parallel with an uncharged 40 uF capacitor. Determine the loss in electrostatic energy during the charge redistribution process.",
    "options": "1.0 x 10^-2 J",
    "options": ["1.0 x 10^-2 J", "1.25 x 10^-2 J", "2.5 x 10^-3 J", "7.5 x 10^-3 J"],
    "answer": "1.0 x 10^-2 J"
  },
  {
    "question": "In a balanced Wheatstone bridge, the four arms have resistances R1 = 10 ohms, R2 = 20 ohms, R3 = X ohms, and R4 = 40 ohms in cyclic order. If a uniform slide wire potentiometer of length 100 cm is used to replicate this ratio, determine the balancing length from the zero end matching the R1/R2 segment.",
    "options": ["33.3 cm", "50.0 cm", "66.7 cm", "25.0 cm"],
    "answer": "33.3 cm"
  },
  {
    "question": "A copper wire loop of area 0.1 m^2 is placed in a magnetic field directed perpendicular to the plane of the loop. The magnetic flux density varies with time according to B = 0.5t^2 - 0.2t (where B is in Tesla and t is in seconds). Calculate the induced e.m.f. in the loop at t = 3 seconds.",
    "options": ["0.28 V", "2.80 V", "0.30 V", "0.14 V"],
    "answer": "0.28 V"
  },
  {
    "question": "An alternating current circuit contains a 100-ohm resistor, a 2 H inductor, and an unknown capacitor connected in series. When driven by an AC voltage of frequency 50 Hz, the current is in phase with the voltage. Calculate the capacitance of the capacitor. (Take pi^2 = 10)",
    "options": ["5 uF", "10 uF", "2.5 uF", "20 uF"],
    "answer": "5 uF"
  },
  {
    "question": "X-rays of wavelength 0.154 nm undergo Compton scattering from a carbon target. If the scattered radiation is observed at 60 degrees to the incident beam, calculate the wavelength of the scattered photons. (Compton wavelength h/(m_e*c) = 0.00243 nm)",
    "options": ["0.1552 nm", "0.1540 nm", "0.1528 nm", "0.1564 nm"],
    "answer": "0.1552 nm"
  },
  {
    "question": "A sample of radioactive material contains two isotopes X and Y with half-lives of 2 hours and 4 hours respectively. Initially, the activity of X is twice that of Y. Calculate the time that must elapse before their activities become equal.",
    "options": ["8 hours", "4 hours", "6 hours", "12 hours"],
    "answer": "8 hours"
  },
  {
    "question": "Determine the minimum kinetic energy a proton must possess to penetrate the Coulomb barrier of a gold nucleus (Z=79, mass number = 197), assuming the radius of the gold nucleus is 7.0 x 10^-15 m. (Take e = 1.6 x 10^-19 C, k = 9.0 x 10^9 N m^2/C^2)",
    "options": ["16.2 MeV", "8.1 MeV", "24.3 MeV", "12.5 MeV"],
    "answer": "16.2 MeV"
  },
  {
    "question": "A modern standard telescope uses a concave parabolic mirror with a diameter of 2.0 m. If it detects light of wavelength 500 nm, calculate the theoretical angular resolution limit imposed by diffraction.",
    "options": ["3.05 x 10^-7 rad", "2.50 x 10^-7 rad", "6.10 x 10^-7 rad", "1.22 x 10^-6 rad"],
    "answer": "3.05 x 10^-7 rad"
  },
  {
    "question": "A direct current shunt motor running on a 240 V supply draws an armature current of 20 A when delivering full load at 1200 rpm. If the armature resistance is 0.5 ohms, determine the back e.m.f. induced in the armature.",
    "options": ["230 V", "250 V", "240 V", "220 V"],
    "answer": "230 V"
  },
  {
    "question": "A real gas is throttled through a porous plug in a Joule-Thomson expansion from high pressure to low pressure under adiabatic conditions. If the gas temperature falls during expansion, it implies that the initial temperature of the gas was:",
    "options": ["Below its inversion temperature", "Above its inversion temperature", "Equal to its critical temperature", "Absolute zero"],
    "answer": "Below its inversion temperature"
  },
  {
    "question": "A dynamic system consists of a fly-wheel of mass 50 kg and radius of gyration 0.4 m. If it accelerates from rest to an angular velocity of 20 rad/s in 10 seconds under a constant torque, calculate the value of the applied torque.",
    "options": ["16 N m", "8 N m", "32 N m", "4 N m"],
    "answer": "16 N m"
  },
  {
    "question": "A glass u-tube contains water in equilibrium. If the water column on one side is depressed slightly and released, it performs simple harmonic motion. If the total length of the water column is L, find the period of oscillation.",
    "options": ["2*pi * sqrt(L / 2g)", "2*pi * sqrt(L / g)", "2*pi * sqrt(2L / g)", "pi * sqrt(L / g)"],
    "answer": "2*pi * sqrt(L / 2g)"
  },
  {
    "question": "An AC voltage source represented by v = 311 sin(100pi*t) is connected across a pure 50 uF capacitor. Determine the expression for the instantaneous alternating current flowing in the circuit.",
    "options": ["i = 4.89 sin(100pi*t + pi/2)", "i = 4.89 sin(100pi*t)", "i = 3.11 sin(100pi*t - pi/2)", "i = 2.20 sin(100pi*t + pi/2)"],
    "answer": "i = 4.89 sin(100pi*t + pi/2)"
  },
  {
    "question": "A massive particle has a relativistic total energy that is exactly three times its rest mass energy. Determine the velocity of the particle expressed in terms of the speed of light c.",
    "options": ["0.943c", "0.866c", "0.707c", "0.500c"],
    "answer": "0.943c"
  }, {
    "question": "A uniform thin rod of mass M and length L is pivoted smoothly at one end. It is held horizontally and released from rest. Calculate the angular velocity of the rod as it passes through the vertical position. (Take acceleration due to gravity as g)",
    "options": ["sqrt(3g / L)", "sqrt(2g / L)", "sqrt(6g / L)", "sqrt(g / L)"],
    "answer": "sqrt(3g / L)"
  },
  {
    "question": "A liquid of density rho and surface tension T rises to a height h in a capillary tube of radius r. If the tube is pushed down into the liquid so that only a length h/2 remains above the liquid surface, what will happen to the liquid behavior?",
    "options": ["It rises to the top and stays there without overflowing", "It overflows continuously down the sides", "It rises to a height h and drops back down", "It does not enter the tube at all"],
    "answer": "It rises to the top and stays there without overflowing"
  },
  {
    "question": "A whistle emitting a sound of frequency 450 Hz is rotated in a horizontal circle of radius 1.2 m at a constant angular velocity of 15 rad/s. Determine the lowest frequency heard by a stationary observer located far away in the plane of the circle. (Speed of sound in air = 340 m/s)",
    "options": ["427 Hz", "475 Hz", "412 Hz", "438 Hz"],
    "answer": "427 Hz"
  },
  {
    "question": "An ideal gas expands isothermally from an initial volume V1 to a final volume V2, performing 1200 J of work. If the same gas sample is instead expanded adiabatically from the same initial state to the same final volume V2, what can be concluded about the work done by the gas?",
    "options": ["It will be less than 1200 J", "It will be greater than 1200 J", "It will be exactly 1200 J", "It will be exactly 0 J"],
    "answer": "It will be less than 1200 J"
  },
  {
    "question": "Two thin converging lenses of focal lengths 15 cm and 20 cm are placed coaxially separated by a distance of 5 cm in air. Calculate the effective power of this lens combination.",
    "options": ["+9.17 D", "+11.67 D", "+5.00 D", "+8.33 D"],
    "answer": "+9.17 D"
  },
  {
    "question": "A parallel plate capacitor with plate separation d is charged by a battery to a potential difference V0. The battery is then disconnected, and a dielectric slab of thickness d/2 and dielectric constant k = 3 is inserted symmetrically between the plates. Calculate the new potential difference across the capacitor.",
    "options": ["2V0 / 3", "V0 / 3", "3V0 / 4", "V0 / 2"],
    "answer": "2V0 / 3"
  },
  {
    "question": "A circular wire loop of radius R and resistance r lies flat on a horizontal table. A uniform magnetic field points vertically upward through the loop. If the magnetic field strength decays exponentially with time according to B(t) = B0 * e^(-t/tau), determine the total thermal energy dissipated in the loop from t = 0 to infinity.",
    "options": ["(pi^2 * B0^2 * R^4) / (2 * r * tau)", "(pi * B0^2 * R^2) / (r * tau)", "(pi^2 * B0^2 * R^4) / (r * tau)", "(2 * pi^2 * B0^2 * R^2) / r"],
    "answer": "(pi^2 * B0^2 * R^4) / (2 * r * tau)"
  },
  {
    "question": "An alternating current circuit consists of a pure inductor of 0.4 H connected in series with a resistor of 60 ohms. If the applied voltage is v = 200 sin(200t), calculate the maximum value of the voltage drop measured across the inductor.",
    "options": "160 V",
    "options": ["160 V", "120 V", "200 V", "80 V"],
    "answer": "160 V"
  },
  {
    "question": "A non-relativistic electron and a proton have identical de Broglie wavelengths. Calculate the ratio of the kinetic energy of the electron to that of the proton (K_e / K_p). (Take mass of proton as M and mass of electron as m)",
    "options": ["M / m", "m / M", "sqrt(M / m)", "M^2 / m^2"],
    "answer": "M / m"
  },
  {
    "question": "A radioactive nucleus X decays via a sequence of alpha and beta-minus emissions to form a stable nucleus Y. If the atomic number decreases by 6 and the mass number decreases by 16 during the entire process, how many beta-minus particles were emitted?",
    "options": ["2", "4", "6", "0"],
    "answer": "2"
  },
  {
    "question": "A body of mass 2 kg slides down a rough curved track from a height of 5 m. If it reaches the bottom of the track with a velocity of 8 m/s, calculate the work done against friction. (Take g = 10 m/s^2)",
    "options": ["36 J", "64 J", "100 J", "16 J"],
    "answer": "36 J"
  },
  {
    "question": "A modern fiber-optic cable utilizes a glass core with a refractive index of 1.55. It is surrounded by a cladding material of refractive index 1.40. Calculate the critical angle at the core-cladding interface.",
    "options": ["64.6 degrees", "42.1 degrees", "55.4 degrees", "71.2 degrees"],
    "answer": "64.6 degrees"
  },
  {
    "question": "An open pipe of length 60 cm resonates at its first overtone frequency. What must be the length of a pipe closed at one end so that its fundamental frequency matches this overtone? (Assume identical end corrections)",
    "options": ["15 cm", "30 cm", "45 cm", "60 cm"],
    "answer": "15 cm"
  },
  {
    "question": "A heat engine absorbs 6000 J of heat from a thermal reservoir at 400 K and performs 1500 J of mechanical work before exhausting waste heat to a cold reservoir at 250 K. What can be concluded about this engine design?",
    "options": ["It violates the Second Law of Thermodynamics (Entropy decreases)", "It is a perfectly reversible Carnot engine", "It operates normally within thermodynamic laws", "It violates the First Law of Thermodynamics"],
    "answer": "It violates the Second Law of Thermodynamics (Entropy decreases)"
  },
  {
    "question": "Two point charges q1 = +8 uC and q2 = -2 uC are placed 20 cm apart in a vacuum. At what position along the line passing through both charges is the net electric field intensity equal to zero?",
    "options": ["20 cm outside to the right of q2", "10 cm outside to the left of q1", "6.7 cm to the right of q1", "13.3 cm to the left of q2"],
    "answer": "20 cm outside to the right of q2"
  },
  {
    "question": "A constant voltage source of 12 V is connected across a uniform slide wire potentiometer of length 100 cm. A standard cell of e.m.f 1.08 V balances at a length of 45 cm. Calculate the total potential drop across the entire 100 cm length of the potentiometer wire.",
    "options": ["2.40 V", "12.00 V", "1.08 V", "5.40 V"],
    "answer": "2.40 V"
  },
  {
    "question": "A circular coil of 100 turns and radius 5 cm carries a steady current of 4 A. Determine the magnetic dipole moment of the coil system.",
    "options": ["3.14 A m^2", "31.42 A m^2", "0.31 A m^2", "6.28 A m^2"],
    "answer": "3.14 A m^2"
  },
  {
    "push": "A step-down transformer has a primary winding of 1200 turns and a secondary winding of 60 turns. It is connected to a 240 V AC supply line. If the secondary circuit draws a current of 15 A at an efficiency of 80%, calculate the current drawn by the primary winding.",
    "options": ["0.94 A", "0.75 A", "0.60 A", "1.18 A"],
    "answer": "0.94 A"
  },
  {
    "question": "In a series R-L-C resonant circuit, the resonance frequency is f0. If the inductance is doubled and the capacitance is halved, what will be the new resonant frequency of the circuit?",
    "options": ["f0", "2 * f0", "f0 / 2", "4 * f0"],
    "answer": "f0"
  },
  {
    "question": "Monochromatic light of wavelength 400 nm hits a metal surface whose photoelectric work function is 2.0 eV. Calculate the maximum stopping potential required to reduce the photocurrent to zero. (Take h = 6.63 x 10^-34 Js, c = 3.0 x 10^8 m/s, 1 eV = 1.6 x 10^-19 J)",
    "options": ["1.11 V", "3.11 V", "2.00 V", "0.89 V"],
    "answer": "1.11 V"
  },
  {
    "question": "A newly prepared radioactive sample has an activity of A0. If its activity drops to A0/16 after a time interval of 12 days, calculate the decay constant of the radioactive isotope per day.",
    "options": ["0.231 per day", "0.058 per day", "0.173 per day", "0.347 per day"],
    "answer": "0.231 per day"
  },
  {
    "question": "A block of mass 0.4 kg is attached to a vertical spring and executes simple harmonic motion. If the maximum acceleration of the block is 10 m/s^2 and its maximum velocity is 2 m/s, determine the force constant of the spring.",
    "options": ["10 N/m", "25 N/m", "5 N/m", "20 N/m"],
    "answer": "10 N/m"
  },
  {
    "question": "An astronomical telescope has an objective lens of focal length 120 cm and an eyepiece of focal length 4 cm. When adjusted to view a distant tower such that the final image is formed at the near point of distinct vision (25 cm), calculate the separation between the lenses.",
    "options": ["123.45 cm", "124.00 cm", "116.55 cm", "120.00 cm"],
    "answer": "123.45 cm"
  },
  {
    "question": "A uniform wire of resistance 18 ohms is bent into the shape of a perfect equilateral triangle. Determine the effective resistance measured between any two vertices of the triangle.",
    "options": ["4 ohms", "6 ohms", "9 ohms", "12 ohms"],
    "answer": "4 ohms"
  },
  {
    "question": "A space traveler moves past Earth at a relativistic speed of 0.8c. According to clocks on Earth, exactly 5 years elapse during the voyage. How much time passes on the space traveler's personal wrist watch?",
    "options": ["3 years", "4 years", "6.25 years", "2.5 years"],
    "answer": "3 years"
  },
{
    question: "WAEC Physics: The wave phenomenon that proves that light waves are transverse waves is:",
    options: ["A. Reflection", "B. Interference", "C. Diffraction", "D. Polarization"],
    answer: "D. Polarization"
},
{
    question: "WAEC Physics: Calculate the potential energy of a 5 kg block lifted to a height of 10 meters above the ground. [g = 10 m/s²]",
    options: ["A. 50 J", "B. 15 J", "C. 250 J", "D. 500 J"],
    answer: "D. 500 J"
},
{
    question: "WAEC Physics: The escape velocity of a projectile from the earth's surface depends fundamentally on the earth's mass and its:",
    options: ["A. Atmospheric density", "B. Radius", "C. Surface temperature", "D. Rotational speed"],
    answer: "B. Radius"
},
{
    question: "WAEC Physics: Which type of lens is used to correct myopia (short-sightedness)?",
    options: ["A. Convex lens", "B. Concave lens", "C. Bifocal lens", "D. Cylindrical lens"],
    answer: "B. Concave lens"
},
{
    question: "WAEC Physics: The mode of heat transfer that requires no material medium for its propagation is:",
    options: ["A. Conduction", "B. Convection", "C. Radiation", "D. Insulation"],
    answer: "C. Radiation"
},
{
    question: "WAEC Physics: A radio wave has a frequency of 3 × 10⁶ Hz. Calculate its wavelength if the speed of light is 3 × 10⁸ m/s.",
    options: ["A. 10m", "B. 100m", "C. 1m", "D. 0.01m"],
    answer: "B. 100m"
},
{
    question: "WAEC Physics: The property of a liquid that makes its surface behave like an elastic stretched skin is called:",
    options: ["A. Viscosity", "B. Capillarity", "C. Surface tension", "D. Osmosis"],
    answer: "C. Surface tension"
},
{
    question: "WAEC Physics: An electric kettle rated 2kW is used for 2 hours. Calculate the electrical energy consumed in kilowatt-hours (kWh).",
    options: ["A. 1 kWh", "B. 4 kWh", "C. 2 kWh", "D. 0.5 kWh"],
    answer: "B. 4 kWh"
},
{
    question: "WAEC Physics: Which of the following features is used to minimize heat loss by radiation in a vacuum flask?",
    options: ["A. The cork stopper", "B. The vacuum space", "C. The silvered inner walls", "D. The outer plastic case"],
    answer: "C. The silvered inner walls"
},
{
    question: "WAEC Physics: The dynamic device used to step up or step down an alternating voltage is a:",
    options: ["A. Capacitor", "B. Resistor", "C. Transformer", "D. Transistor"],
    answer: "C. Transformer"
},
{
    question: "WAEC Physics: Calculate the frequency of a simple pendulum if it takes 20 seconds to make 10 complete oscillations.",
    options: ["A. 2.0 Hz", "B. 0.5 Hz", "C. 10 Hz", "D. 0.2 Hz"],
    answer: "B. 0.5 Hz"
},
{
    question: "WAEC Physics: The stationary subatomic particle that orbits around the nucleus of an atom is the:",
    options: ["A. Proton", "B. Neutron", "C. Electron", "D. Positron"],
    answer: "C. Electron"
},
{
    question: "WAEC Physics: Which of the following electromagnetic radiations has the shortest wavelength?",
    options: ["A. Radio waves", "B. Infrared rays", "C. Ultraviolet rays", "D. Gamma rays"],
    answer: "D. Gamma rays"
},
{
    question: "WAEC Physics: According to Ohm's Law, the current flowing through a metallic conductor is directly proportional to the potential difference across its ends, provided that ________ remains constant.",
    options: ["A. Resistance", "B. Length", "C. Temperature", "D. Cross-sectional area"],
    answer: "C. Temperature"
},
{
    question: "WAEC Physics: The sudden apparent shift in position of an object when viewed from two different points against a distant background is called:",
    options: ["A. Parallax", "B. Refraction", "C. Total internal reflection", "D. Dispersion"],
    answer: "A. Parallax"
},
{
    question: "WAEC Physics: Calculate the momentum of a 0.5 kg ball moving with a uniform velocity of 20 m/s.",
    options: ["A. 10 kg m/s", "B. 40 kg m/s", "C. 5 kg m/s", "D. 2.5 kg m/s"],
    answer: "A. 10 kg m/s"
},
{
    question: "WAEC Physics: The phenomenon by which an unmagnetized magnetic material acquires magnetic properties simply by being placed near a magnet is called magnetic:",
    options: ["A. Saturation", "B. Induction", "C. Conduction", "D. Demagnetization"],
    answer: "B. Induction"
},
{
    question: "WAEC Physics: An object of mass 2 kg falls freely from a high cliff. Calculate its kinetic energy after falling for 2 seconds. [g = 10 m/s²]",
    options: ["A. 400 J", "B. 200 J", "C. 100 J", "D. 50 J"],
    answer: "A. 400 J"
},
{
    question: "WAEC Physics: The optical instrument used by a submarine captain to view objects above the water surface is a:",
    options: ["A. Microscope", "B. Telescope", "C. Periscope", "D. Kaleidoscope"],
    answer: "C. Periscope"
},
{
    question: "WAEC Physics: The internal friction between the layers of a fluid moving relative to each other is known as:",
    options: ["A. Surface tension", "B. Viscosity", "C. Friction", "D. Capillarity"],
    answer: "B. Viscosity"
},
{
    question: "WAEC Physics: A capacitor of capacitance 4μF is connected to a 10V DC source. Calculate the charge stored on the capacitor.",
    options: ["A. 40 μC", "B. 2.5 μC", "C. 0.4 μC", "D. 14 μC"],
    answer: "A. 40 μC"
},
{
    question: "WAEC Physics: The critical angle for a material medium of refractive index 2 is:",
    options: ["A. 30°", "B. 45°", "C. 60°", "D. 90°"],
    answer: "A. 30°"
},
{
    question: "WAEC Physics: Which of the following instruments is used to detect the presence of static electric charges?",
    options: ["A. Gold-leaf electroscope", "B. Galvanometer", "C. Ammeter", "D. Voltmeter"],
    answer: "A. Gold-leaf electroscope"
},
{
    question: "WAEC Physics: The total distance traveled by an object executing uniform circular motion during one complete revolution of radius r is:",
    options: ["A. πr", "B. 2πr", "C. πr²", "D. 2r"],
    answer: "B. 2πr"
},
{
    question: "WAEC Physics: The emission of electrons from a metallic surface when electromagnetic radiation of a suitable frequency falls upon it is called:",
    options: ["A. Thermionic emission", "B. Photoelectric emission", "C. Field emission", "D. Secondary emission"],
    answer: "B. Photoelectric emission"
},
{
    question: "WAEC Physics: Calculate the mechanical advantage (MA) of a machine if an effort of 20N is used to raise a load of 100N.",
    options: ["A. 5", "B. 0.2", "C. 80", "D. 120"],
    answer: "A. 5"
},{
    question: "WAEC Physics: A projectile is launched from the ground with an initial velocity of 50 m/s at an angle of 30° to the horizontal. Calculate the time of flight. [g = 10 m/s²]",
    options: ["A. 5.0 s", "B. 2.5 s", "C. 8.6 s", "D. 10.0 s"],
    answer: "A. 5.0 s"
},
{
    question: "WAEC Physics: A stone of mass 0.2 kg is tied to a string and whirled in a horizontal circle of radius 0.5 m with a uniform speed of 4 m/s. Calculate the centripetal force acting on the stone.",
    options: ["A. 6.4 N", "B. 3.2 N", "C. 1.6 N", "D. 8.0 N"],
    answer: "A. 6.4 N"
},
{
    question: "WAEC Physics: An astronomical telescope has an objective lens of focal length 100 cm and an eyepiece of focal length 5 cm. Calculate its magnifying power when in normal adjustment.",
    options: ["A. 20", "B. 500", "C. 95", "D. 105"],
    answer: "A. 20"
},
{
    question: "WAEC Physics: The property of a wave that allows it to bend around sharp obstacles or corners is called:",
    options: ["A. Reflection", "B. Refraction", "C. Diffraction", "D. Interference"],
    answer: "C. Diffraction"
},
{
    question: "WAEC Physics: A step-down transformer has an efficiency of 80%. If the primary voltage is 240V and the primary current is 5A, calculate the power output.",
    options: ["A. 1200 W", "B. 960 W", "C. 240 W", "D. 1500 W"],
    answer: "B. 960 W"
},
{
    question: "WAEC Physics: Calculate the velocity of a wave whose progressive wave equation is given by y = 0.05 sin(400t - 2x), where t is in seconds and x is in meters.",
    options: ["A. 200 m/s", "B. 800 m/s", "C. 50 m/s", "D. 400 m/s"],
    answer: "A. 200 m/s"
},
{
    question: "WAEC Physics: Which of the following statement is true regarding the electrical force between two point charges according to Coulomb's Law?",
    options: ["A. Inversely proportional to the distance between them", "B. Directly proportional to the square of the distance between them", "C. Inversely proportional to the square of the distance between them", "D. Inversely proportional to the product of the charges"],
    answer: "C. Inversely proportional to the square of the distance between them"
},
{
    question: "WAEC Physics: An object weights 60N in air and 48N when completely immersed in water. Calculate the relative density of the object.",
    options: ["A. 5.0", "B. 1.2", "C. 4.0", "D. 0.8"],
    answer: "A. 5.0"
},
{
    question: "WAEC Physics: The temperature at which the saturated vapor pressure of a liquid is exactly equal to 760 mmHg is known as its standard:",
    options: ["A. Melting point", "B. Boiling point", "C. Ice point", "D. Dew point"],
    answer: "B. Boiling point"
},
{
    question: "WAEC Physics: A platinum resistance thermometer has a resistance of 4.0Ω at 0°C and 9.0Ω at 100°C. Calculate the temperature when the resistance is 6.5Ω.",
    options: ["A. 50°C", "B. 65°C", "C. 40°C", "D. 60°C"],
    answer: "A. 50°C"
},
{
    question: "WAEC Physics: Which of the following factors does NOT affect the rate of evaporation of a liquid?",
    options: ["A. Surface area exposed", "B. Prevailing atmospheric pressure", "C. Volume of the liquid", "D. Humidity of the surrounding air"],
    answer: "C. Volume of the liquid"
},
{
    question: "WAEC Physics: A uniform meter rule is balanced horizontally on a knife-edge at the 40 cm mark when a mass of 60 g is suspended from the 10 cm mark. Calculate the mass of the meter rule.",
    options: ["A. 180 g", "B. 120 g", "C. 240 g", "D. 90 g"],
    answer: "A. 180 g"
},
{
    question: "WAEC Physics: The thermodynamic parameter defined as the degree of disorderliness or randomness in a physical system is called:",
    options: ["A. Enthalpy", "B. Entropy", "C. Latent heat", "D. Internal energy"],
    answer: "B. Entropy"
},
{
    question: "WAEC Physics: Calculate the velocity of sound in air at 27°C if the velocity of sound in air at 0°C is 332 m/s. [Take absolute zero as -273°C]",
    options: ["A. 348 m/s", "B. 360 m/s", "C. 315 m/s", "D. 332 m/s"],
    answer: "A. 348 m/s"
},
{
    question: "WAEC Physics: Two mirrors are placed at an angle of 60° to each other. Calculate the total number of distinct images formed of an object placed between them.",
    options: ["A. 6", "B. 5", "C. 4", "D. 7"],
    answer: "B. 5"
},
{
    question: "WAEC Physics: The localized electric field strength E at a distance r from a point charge Q in free space is proportional to:",
    options: ["A. r", "B. 1/r", "C. 1/r²", "D. Q²"],
    answer: "C. 1/r²"
},
{
    question: "WAEC Physics: A direct current of 5.0 Amperes is passed through an aqueous electrolyte solution for 10 minutes. Calculate the total quantity of electricity that passed through.",
    options: ["A. 50 C", "B. 3000 C", "C. 500 C", "D. 2 C"],
    answer: "B. 3000 C"
},
{
    question: "WAEC Physics: Which of the following devices is utilized as a basic component to store electrical energy in an electrostatic circuit?",
    options: ["A. Inductor", "B. Resistor", "C. Capacitor", "D. Rheostat"],
    answer: "C. Capacitor"
},
{
    question: "WAEC Physics: A copper wire has a resistance of 10Ω. What will be its new resistance if its length is doubled and its cross-sectional area is halved?",
    options: ["A. 10Ω", "B. 20Ω", "C. 40Ω", "D. 5Ω"],
    answer: "C. 40Ω"
},
{
    question: "WAEC Physics: The work function of a metal is 3.0 eV. Calculate the threshold frequency of the metal. [h = 6.6 × 10⁻³⁴ Js, 1 eV = 1.6 × 10⁻¹⁹ J]",
    options: ["A. 7.27 × 10¹⁴ Hz", "B. 4.54 × 10¹⁴ Hz", "C. 1.38 × 10¹⁵ Hz", "D. 2.42 × 10¹² Hz"],
    answer: "A. 7.27 × 10¹⁴ Hz"
},
{
    question: "WAEC Physics: The mass defect of a nuclear reaction is 0.005 g. Calculate the energy released in Joules. [c = 3.0 × 10⁸ m/s]",
    options: ["A. 4.5 × 10¹¹ J", "B. 4.5 × 10¹⁴ J", "C. 1.5 × 10⁸ J", "D. 1.5 × 10⁵ J"],
    answer: "A. 4.5 × 10¹¹ J"
},
{
    question: "WAEC Physics: A radioactive sample has a half-life of 4 days. What fraction of the original sample will remain un-decayed after 12 days?",
    options: ["A. 1/4", "B. 1/8", "C. 1/16", "D. 1/3"],
    answer: "B. 1/8"
},
{
    question: "WAEC Physics: The operational parameter that describes a logic gate whose output is only 1 when all its corresponding inputs are 0 is the:",
    options: ["A. AND gate", "B. OR gate", "C. NOR gate", "D. NAND gate"],
    answer: "C. NOR gate"
},
{
    question: "WAEC Physics: Which of the following waves requires a material medium for its propagation across space?",
    options: ["A. Light waves", "B. Radio waves", "C. Sound waves", "D. X-rays"],
    answer: "C. Sound waves"
},
{
    question: "WAEC Physics: Calculate the internal resistance of a cell of EMF 2.0V if it delivers a current of 0.5A through an external resistor of 3.6Ω.",
    options: ["A. 0.4Ω", "B. 0.2Ω", "C. 4.0Ω", "D. 0.8Ω"],
    answer: "A. 0.4Ω"
},
{
    question: "WAEC Physics: The apparent depth of a swimming pool filled with a liquid of refractive index 1.33 is 3.0 m. Calculate the real depth of the pool.",
    options: ["A. 4.0 m", "B. 2.25 m", "C. 3.99 m", "D. 5.33 m"],
    answer: "A. 4.0 m"
},
{
    question: "WAEC Physics: The physical lens parameter utilized inside a simple hand-held magnifying glass instrument is a:",
    options: ["A. Diverging lens", "B. Concave lens", "C. Converging lens", "D. Cylindrical lens"],
    answer: "C. Converging lens"
},
{
    question: "WAEC Physics: Which of the following physical variables determines the pitch or sharpness of a musical sound note?",
    options: ["A. Amplitude", "B. Frequency", "C. Wavelength", "D. Overtones"],
    answer: "B. Frequency"
},
{
    question: "WAEC Physics: Calculate the velocity of an electron moving through a uniform magnetic field of flux density 0.02 T if it experiences a maximum force of 3.2 × 10⁻¹⁵ N. [e = 1.6 × 10⁻¹⁹ C]",
    options: ["A. 1.0 × 10⁶ m/s", "B. 2.0 × 10⁵ m/s", "C. 1.0 × 10⁵ m/s", "D. 4.0 × 10⁶ m/s"],
    answer: "A. 1.0 × 10⁶ m/s"
},
{
    question: "WAEC Physics: The conversion process where gas molecules directly deposit into solid structures without changing to liquid form is called:",
    options: ["A. Sublimation", "B. Deposition", "C. Condensation", "D. Solidification"],
    answer: "B. Deposition"
},
{
    question: "WAEC Physics: An object is dropped from a hot air balloon ascending vertically at 5 m/s. If the drop occurs at a height of 30 m, calculate the time it takes the object to hit the ground. [g = 10 m/s²]",
    options: ["A. 3.0 s", "B. 2.5 s", "C. 2.0 s", "D. 4.0 s"],
    answer: "A. 3.0 s"
},
{
    question: "WAEC Physics: A physical mechanical device has a velocity ratio (VR) of 6. If it requires an effort of 40N to lift a load of 160N, calculate the efficiency of the machine.",
    options: ["A. 66.7%", "B. 75.0%", "C. 80.0%", "D. 50.0%"],
    answer: "A. 66.7%"
},
{
    question: "WAEC Physics: The upthrust acting on a body completely or partially immersed in a fluid is equal to the weight of the fluid displaced. This is known as:",
    options: ["A. Principle of Flotation", "B. Archimedes' Principle", "C. Pascal's Law", "D. Newton's Third Law"],
    answer: "B. Archimedes' Principle"
},
{
    question: "WAEC Physics: Calculate the stress in a metallic wire of diameter 2.0 mm if it is pulled by a heavy tension load force of 314N. [Take π = 3.14]",
    options: ["A. 1.0 × 10⁸ N/m²", "B. 1.0 × 10⁷ N/m²", "C. 3.14 × 10⁵ N/m²", "D. 2.5 × 10⁶ N/m²"],
    answer: "A. 1.0 × 10⁸ N/m²"
},
{
    question: "WAEC Physics: The fundamental constant parameter that determines the relationship between the energy of a photon and its electromagnetic frequency scale is:",
    options: ["A. Boltzmann constant", "B. Planck's constant", "C. Rydberg constant", "D. Avogadro's number"],
    answer: "B. Planck's constant"
},{
    question: "WAEC Physics: An object moves with a constant speed of 10 m/s in a circular path of radius 5 m. Calculate its angular velocity.",
    options: ["A. 2.0 rad/s", "B. 0.5 rad/s", "C. 50 rad/s", "D. 4.0 rad/s"],
    answer: "A. 2.0 rad/s"
},
{
    question: "WAEC Physics: A uniform wire of resistance 20Ω is stretched uniformly until its length is doubled. Calculate its new electrical resistance.",
    options: ["A. 80Ω", "B. 40Ω", "C. 20Ω", "D. 10Ω"],
    answer: "A. 80Ω"
},
{
    question: "WAEC Physics: The physical device that relies on the principles of electromagnetic induction to convert structural mechanical energy directly into electrical energy is a:",
    options: ["A. Dynamo / Generator", "B. Electric Motor", "C. Transformer", "D. Induction Coil"],
    answer: "A. Dynamo / Generator"
},
{
    question: "WAEC Physics: Calculate the frequency of the fundamental note produced by a closed pipe of length 0.5 m if the velocity of sound in air is 340 m/s.",
    options: ["A. 170 Hz", "B. 340 Hz", "C. 85 Hz", "D. 680 Hz"],
    answer: "A. 170 Hz"
},
{
    question: "WAEC Physics: Which of the following laws states that for a fluid undergoing steady flow, an increase in velocity occurs simultaneously with a decrease in pressure?",
    options: ["A. Archimedes' Principle", "B. Bernoulli's Principle", "C. Hooke's Law", "D. Pascal's Law"],
    answer: "B. Bernoulli's Principle"
},
{
    question: "WAEC Physics: An astronomical object has twice the mass of the Earth and twice the Earth's radius. Calculate the acceleration due to gravity on its surface if g on Earth is 10 m/s².",
    options: ["A. 5.0 m/s²", "B. 10.0 m/s²", "C. 20.0 m/s²", "D. 2.5 m/s²"],
    answer: "A. 5.0 m/s²"
},
{
    question: "WAEC Physics: A converging lens of focal length 20 cm is placed in contact with a diverging lens of focal length 50 cm. Calculate the combined power of the lens system in dioptres.",
    options: ["A. +3.0 D", "B. +7.0 D", "C. -3.0 D", "D. +1.5 D"],
    answer: "A. +3.0 D"
},
{
    question: "WAEC Physics: Calculate the current passing through a galvanometer of resistance 50Ω when a shunt of 5Ω is connected across it to measure a total circuit current of 11 Amperes.",
    options: ["A. 1.0 Ampere", "B. 10.0 Amperes", "C. 0.5 Ampere", "D. 2.0 Amperes"],
    answer: "A. 1.0 Ampere"
},
{
    question: "WAEC Physics: The optical phenomenon responsible for the sparkling brilliant appearance of a finely cut diamond structure is:",
    options: ["A. Total internal reflection", "B. Optical dispersion", "C. Light diffraction", "D. Interference"],
    answer: "A. Total internal reflection"
},
{
    question: "WAEC Physics: A sound source has a wave frequency of 500 Hz. Calculate the distance between two consecutive compression zones if the sound speed is 350 m/s.",
    options: ["A. 0.70 m", "B. 1.43 m", "C. 0.35 m", "D. 1.75 m"],
    answer: "A. 0.70 m"
},
{
    question: "WAEC Physics: The thermodynamic law which introduces the fundamental baseline concept of absolute temperature and thermal equilibrium across multiple independent bodies is known as the:",
    options: ["A. Zeroth Law of Thermodynamics", "B. First Law of Thermodynamics", "C. Second Law of Thermodynamics", "D. Third Law of Thermodynamics"],
    answer: "A. Zeroth Law of Thermodynamics"
},
{
    question: "WAEC Physics: Calculate the magnetic force acting on a straight copper conductor of length 2.0 m carrying a current of 5.0A when placed at right angles inside a field of flux density 0.4 T.",
    options: ["A. 4.0 N", "B. 2.0 N", "C. 0.8 N", "D. 10.0 N"],
    answer: "A. 4.0 N"
},
{
    question: "WAEC Physics: The particle emissions parameters dictate that when a radioactive nucleus throws off an alpha particle, its structural mass number:",
    options: ["A. Decreases by 4", "B. Decreases by 2", "C. Increases by 4", "D. Remains completely unchanged"],
    answer: "A. Decreases by 4"
},
{
    question: "WAEC Physics: Calculate the velocity of an electromagnetic wave travelling inside a glass medium whose absolute refractive index is measured at 1.50. [Speed of light in vacuum = 3.0 × 10⁸ m/s]",
    options: ["A. 2.0 × 10⁸ m/s", "B. 4.5 × 10⁸ m/s", "C. 1.5 × 10⁸ m/s", "D. 2.5 × 10⁸ m/s"],
    answer: "A. 2.0 × 10⁸ m/s"
},
{
    question: "WAEC Physics: The phenomenon by which liquid climbs up dynamically inside a narrow bore tube against the downward pull of gravity is called:",
    options: ["A. Viscosity", "B. Capillarity", "C. Surface Tension", "D. Hydrostatic pressure"],
    answer: "B. Capillarity"
},
{
    question: "WAEC Physics: Find the total quantity of heat required to melt 2.0 kg of ice completely at its standard melting point. [Specific latent heat of fusion of ice = 3.36 × 10⁵ J/kg]",
    options: ["A. 6.72 × 10⁵ J", "B. 1.68 × 10⁵ J", "C. 3.36 × 10⁵ J", "D. 5.04 × 10⁵ J"],
    answer: "A. 6.72 × 10⁵ J"
},
{
    question: "WAEC Physics: The basic electronics tracking parameters dictate that a semiconductor material that has been doped with trivalent impurity atoms to create excess holes is called a:",
    options: ["A. p-type semiconductor", "B. n-type semiconductor", "C. Intrinsic semiconductor", "D. Insulator core"],
    answer: "A. p-type semiconductor"
},
{
    question: "WAEC Physics: Calculate the energy of a photon of light whose operational electromagnetic frequency scale is 5.0 × 10¹⁴ Hz. [h = 6.6 × 10⁻³⁴ Js]",
    options: ["A. 3.3 × 10⁻¹⁹ J", "B. 1.32 × 10⁻¹⁹ J", "C. 3.3 × 10⁻²? J", "D. 6.6 × 10⁻¹⁹ J"],
    answer: "A. 3.3 × 10⁻¹⁹ J"
},
{
    question: "WAEC Physics: An elastic spring of force constant 200 N/m is compressed uniformly by a distance of 0.1 m. Calculate the elastic strain energy stored in the spring.",
    options: ["A. 1.0 Joule", "B. 2.0 Joules", "C. 20.0 Joules", "D. 0.5 Joule"],
    answer: "A. 1.0 Joule"
},
{
    question: "WAEC Physics: The optical defect of the human eye where a patient can see distant objects clearly but cannot focus properly on nearby items is called hypermetropia, and is corrected using a:",
    options: ["A. Converging / Convex lens", "B. Diverging / Concave lens", "C. Cylindrical matrix lens", "D. Bifocal composite lens"],
    answer: "A. Converging / Convex lens"
}], Biology: [
{
    question: "WAEC Biology: The structural and functional unit of all living organisms is the:",
    options: ["A. Tissue", "B. Organ", "C. Cell", "D. System"],
    answer: "C. Cell"
},
{
    question: "WAEC Biology: Which of the following organelles is known as the powerhouse of the cell because it is the site of respiration?",
    options: ["A. Nucleus", "B. Mitochondrion", "C. Ribosome", "D. Golgi body"],
    answer: "B. Mitochondrion"
},
{
    question: "WAEC Biology: The process by which green plants manufacture carbohydrate food using sunlight, carbon dioxide, and water is:",
    options: ["A. Respiration", "B. Transpiration", "C. Photosynthesis", "D. Translocation"],
    answer: "C. Photosynthesis"
},
{
    question: "WAEC Biology: The vascular tissue responsible for the upward transport of water and mineral salts from the soil to the leaves is the:",
    options: ["A. Phloem", "B. Xylem", "C. Cambium", "D. Cortex"],
    answer: "B. Xylem"
},
{
    question: "WAEC Biology: The blood vessel that carries deoxygenated blood away from the heart to the lungs for purification is the:",
    options: ["A. Pulmonary artery", "B. Pulmonary vein", "C. Aorta", "D. Vena cava"],
    answer: "A. Pulmonary artery"
},
{
    question: "WAEC Biology: Which of the following dental structures is adapted for tearing flesh in carnivorous animals?",
    options: ["A. Incisors", "B. Canines", "C. Premolars", "D. Molars"],
    answer: "B. Canines"
},
{
    question: "WAEC Biology: The mode of nutrition found in fungi where organisms feed on dead and decaying organic matter is:",
    options: ["A. Autotrophic", "B. Parasitic", "C. Saprophytic", "D. Holozoic"],
    answer: "C. Saprophytic"
},
{
    question: "WAEC Biology: The master endocrine gland responsible for regulating other glands in the mammalian body is the:",
    options: ["A. Thyroid gland", "B. Adrenal gland", "C. Pituitary gland", "D. Pancreas"],
    answer: "C. Pituitary gland"
},
{
    question: "WAEC Biology: The structural unit of the human kidney responsible for filtering waste from the blood to form urine is the:",
    options: ["A. Nephron", "B. Neuron", "C. Alveolus", "D. Ureter"],
    answer: "A. Nephron"
},
{
    question: "WAEC Biology: The phenomenon where an organism resembles another organism or a natural object to escape predators is called:",
    options: ["A. Hibernation", "B. Estivation", "C. Mimicry", "D. Commensalism"],
    answer: "C. Mimicry"
},
{
    question: "WAEC Biology: An example of a vestigial organ in humans is the:",
    options: ["A. Kidney", "B. Appendix", "C. Heart", "D. Liver"],
    answer: "B. Appendix"
},
{
    question: "WAEC Biology: The alternative forms of a specific gene that occupy the same position on homologous chromosomes are known as:",
    options: ["A. Genotypes", "B. Phenotypes", "C. Alleles", "D. Gametes"],
    answer: "C. Alleles"
},
{
    question: "WAEC Biology: A cross between a pure-breeding red-flowered plant and a pure-breeding white-flowered plant produced all pink flowers. This is an example of:",
    options: ["A. Complete dominance", "B. Co-dominance", "C. Incomplete dominance", "D. Sex-linkage"],
    answer: "C. Incomplete dominance"
},
{
    question: "WAEC Biology: Which of the following universal blood groups is known as the universal donor because it lacks antigens on its red blood cells?",
    options: ["A. Group A", "B. Group B", "C. Group AB", "D. Group O"],
    answer: "D. Group O"
},
{
    question: "WAEC Biology: The atmospheric gas that is fixed into the soil by rhizobium bacteria inside the root nodules of leguminous plants is:",
    options: ["A. Oxygen", "B. Carbon dioxide", "C. Nitrogen", "D. Hydrogen"],
    answer: "C. Nitrogen"
},
{
    question: "WAEC Biology: The process of cell division that results in the formation of four daughter cells, each with half the chromosome number of the parent cell, is:",
    options: ["A. Mitosis", "B. Meiosis", "C. Binary fission", "D. Budding"],
    answer: "B. Meiosis"
},
{
    question: "WAEC Biology: In an ecosystem, primary consumers occupy which trophic level?",
    options: ["A. First trophic level", "B. Second trophic level", "C. Third trophic level", "D. Fourth trophic level"],
    answer: "B. Second trophic level"
},
{
    question: "WAEC Biology: The fluid-filled sac that protects the developing mammalian embryo from mechanical shock and drying out is the:",
    options: ["A. Amnion", "B. Chorion", "C. Allantois", "D. Placenta"],
    answer: "A. Amnion"
},
{
    question: "WAEC Biology: The enzyme found in mammalian saliva that initiates the chemical digestion of cooked starch into maltose is:",
    options: ["A. Pepsin", "B. Trypsin", "C. Ptyalin (Amylase)", "D. Lipase"],
    answer: "C. Ptyalin (Amylase)"
},
{
    question: "WAEC Biology: The major respiratory surface for gaseous exchange in adult amphibians when they are on land is the:",
    options: ["A. Gills", "B. Skin", "C. Lungs", "D. Buccal cavity"],
    answer: "C. Lungs"
},
{
    question: "WAEC Biology: Which of the following vitamin deficiencies leads to poor blood clotting and excessive bleeding from minor injuries?",
    options: ["A. Vitamin A", "B. Vitamin C", "C. Vitamin D", "D. Vitamin K"],
    answer: "D. Vitamin K"
},
{
    question: "WAEC Biology: The protective outermost covering found on the cells of plants and fungi, but completely absent in animal cells, is the:",
    options: ["A. Plasma membrane", "B. Cell wall", "C. Cytoplasm", "D. Tonoplast"],
    answer: "B. Cell wall"
},
{
    question: "WAEC Biology: The movement of water molecules from a region of higher water potential to a region of lower water potential through a semi-permeable membrane is:",
    options: ["A. Diffusion", "B. Osmosis", "C. Active transport", "D. Plasmolysis"],
    answer: "B. Osmosis"
},
{
    question: "WAEC Biology: Which of the following skeletal elements forms the axial skeleton of mammals?",
    options: ["A. Pectoral girdle", "B. Pelvic girdle", "C. Vertebral column", "D. Humerus"],
    answer: "C. Vertebral column"
},
{
    question: "WAEC Biology: The chemical substance produced by the liver and stored in the gall bladder to help emulsify fats during digestion is:",
    options: ["A. Gastric juice", "B. Insulin", "C. Bile", "D. Pancreatic juice"],
    answer: "C. Bile"
},
{
    question: "WAEC Biology: The dynamic maintenance of a constant internal environment within a living organism is called:",
    options: ["A. Metabolism", "B. Homeostasis", "C. Osmoregulation", "D. Excretion"],
    answer: "B. Homeostasis"
},
{
    question: "WAEC Biology: The specialized breathing pores found on the bark of older woody stems that allow gaseous exchange are called:",
    options: ["A. Stomata", "B. Lenticels", "C. Spiracles", "D. Cuticles"],
    answer: "B. Lenticels"
},
{
    question: "WAEC Biology: An example of a plant that exhibits carnivorous or insectivorous nutrition to supplement its nitrogen intake is the:",
    options: ["A. Dodder plant", "B. Venus flytrap", "C. Mushroom", "D. Cassava plant"],
    answer: "B. Venus flytrap"
},
{
    question: "WAEC Biology: The hormone secreted by the pancreas that lowers blood glucose levels by converting excess sugar into glycogen is:",
    options: ["A. Adrenaline", "B. Thyroxine", "C. Insulin", "D. Glucagon"],
    answer: "C. Insulin"
}, {
    "question": "Which of the following processes describes the mechanism by which hypertonic sucrose solution causes the pulling away of the cytoplasm from the cell wall of a plant cell?",
    "options": ["Plasmolysis", "Hemolysis", "Turgidity", "Deplasmolysis"],
    "answer": "Plasmolysis"
  },
  {
    "question": "During mammalian spermatogenesis, which of the following cell types undergoes reduction division (meiosis I) to produce haploid secondary spermatocytes?",
    "options": ["Primary spermatocyte", "Spermatogonium", "Spermatid", "Spermatozoon"],
    "answer": "Primary spermatocyte"
  },
  {
    "question": "A heterozgous tall pea plant (Tt) is backcrossed with a homozygous short parent (tt). What is the expected phenotypic ratio of the offspring?",
    "options": ["1 tall : 1 short", "3 tall : 1 short", "All tall", "All short"],
    "answer": "1 tall : 1 short"
  },
  {
    "question": "In the structural organization of ecosystems, which group of organisms occupies the trophic level with the least available energy according to the pyramid of energy?",
    "options": ["Tertiary consumers", "Primary producers", "Primary consumers", "Secondary consumers"],
    "answer": "Tertiary consumers"
  },
  {
    "question": "Which of the following structural adaptations prevents the collapse of the mammalian trachea during inhalation when pressure drops?",
    "options": ["C-shaped cartilaginous rings", "Ciliated epithelial lining", "Elastic muscle fibers", "Mucus-secreting goblet cells"],
    "answer": "C-shaped cartilaginous rings"
  },
  {
    "question": "An illuminated plant shoot bends toward a unilateral light source. This phototropic response is directly mediated by the migration of auxin to which region of the shoot?",
    "options": ["The shaded side, causing cell elongation", "The illuminated side, causing cell division", "The shaded side, inhibiting cell elongation", "The apex, stimulating apical dominance"],
    "answer": "The shaded side, causing cell elongation"
  },
  {
    "question": "During the light-dependent stage of photosynthesis, the photolysis of water molecules directly yields which of the following combinations of products?",
    "options": ["Hydrogen ions, electrons, and oxygen gas", "Carbon dioxide, ATP, and NADPH", "Glucose, oxygen gas, and water", "Hydroxyl ions, ATP, and electrons"],
    "answer": "Hydrogen ions, electrons, and oxygen gas"
  },
  {
    "question": "A sample of soil was heated to 100°C until it reached a constant mass, and then ignited strongly in a crucible. The subsequent loss in mass represents the weight of which soil component?",
    "options": ["Organic matter (humus)", "Capillary water", "Mineral salts", "Soil air"],
    "answer": "Organic matter (humus)"
  },
  {
    "question": "Which of the following biochemical events occurs during the anaerobic pathway of respiration in skeletal muscle tissue under intense exercise?",
    "options": ["Conversion of pyruvate to lactic acid", "Decarboxylation of pyruvate to acetyl-CoA", "Oxidation of NADH in the electron transport chain", "Production of ethanol and carbon dioxide"],
    "answer": "Conversion of pyruvate to lactic acid"
  },
  {
    "question": "In the mammalian kidney, ultrafiltration occurs across the endothelial-capsular membrane. Which structural component prevents large plasma proteins from entering the nephron lumen?",
    "options": ["The podocytes and basement membrane of the glomerulus", "The microvilli of the proximal convoluted tubule", "The thin descending limb of the loop of Henle", "The fenestrated endothelium of the vasa recta"],
    "answer": "The podocytes and basement membrane of the glomerulus"
  },
  {
    "question": "Which evolutionary concept is illustrated by the structural similarity between the wings of a bird and the wings of a butterfly, despite having different embryological origins?",
    "options": ["Analogous structures", "Homologous structures", "Vestigial organs", "Adaptive radiation"],
    "answer": "Analogous structures"
  },
  {
    "question": "A woman of blood group O marries a man of blood group AB. What are the possible genotypes of their biological children?",
    "options": ["AO and BO", "OO and AB", "AA, BB, and OO", "AB and OO"],
    "answer": "AO and BO"
  },
  {
    "question": "The transmission of a nerve impulse across a cholinergic synapse requires the influx of which ions to trigger the exocytosis of synaptic vesicles?",
    "options": ["Calcium ions", "Sodium ions", "Potassium ions", "Chloride ions"],
    "answer": "Calcium ions"
  },
  {
    "question": "Which of the following dental formulas represents a typical herbivorous mammal, such as a rabbit, that exhibits a distinct diastema?",
    "options": ["i 2/1, c 0/0, pm 3/2, m 3/3", "i 3/3, c 1/1, pm 4/4, m 2/3", "i 0/3, c 0/1, pm 3/3, m 3/3", "i 2/2, c 1/1, pm 2/2, m 3/3"],
    "answer": "i 2/1, c 0/0, pm 3/2, m 3/3"
  },
  {
    "question": "In structural anatomy, which of the following vertebrae possesses a prominent vertebrarterial canal (transverse foramen) for the passage of the vertebral artery?",
    "options": ["Cervical vertebra", "Thoracic vertebra", "Lumbar vertebra", "Sacral vertebra"],
    "answer": "Cervical vertebra"
  },
  {
    "question": "Which of the following sequences correctly traces the path of a water molecule absorbed by a root hair cell until it reaches the photosynthetic mesophyll cells of a leaf?",
    "options": ["Root hair -> Cortex -> Endodermis -> Xylem -> Mesophyll", "Root hair -> Endodermis -> Cortex -> Phloem -> Mesophyll", "Root hair -> Xylem -> Endodermis -> Cortex -> Mesophyll", "Root hair -> Cortex -> Phloem -> Xylem -> Mesophyll"],
    "answer": "Root hair -> Cortex -> Endodermis -> Xylem -> Mesophyll"
  },
  {
    "question": "The high efficiency of gas exchange across the insect tracheal system is maintained because tracheoles terminate directly in close proximity to which structures?",
    "options": ["Individual body cells and tissues", "The internal lining of the spiracles", "The muscular walls of the hemocoel", "The blood vessels of the open circulatory system"],
    "answer": "Individual body cells and tissues"
  },
  {
    "question": "Which hormone acts on the collecting ducts of the mammalian kidney to increase water reabsorption during periods of systemic dehydration?",
    "options": ["Antidiuretic hormone", "Aldosterone", "Thyroxine", "Adrenaline"],
    "answer": "Antidiuretic hormone"
  },
  {
    "question": "The structural modification of the mouthparts of a female Anopheles mosquito includes elongated stylets adapted for piercing and sucking. Which ancestral mouthparts form these stylets?",
    "options": ["Mandibles and maxillae", "Labium and labrum", "Hypopharynx and maxillae", "Labial palps and mandibles"],
    "answer": "Mandibles and maxillae"
  },
  {
    "question": "In a biological assay, a food sample turned purple-violet when treated with sodium hydroxide solution followed by a few drops of copper (II) sulphate solution. This indicates the presence of:",
    "options": ["Proteins", "Reducing sugars", "Non-reducing sugars", "Lipids"],
    "answer": "Proteins"
  },
  {
    "question": "Which pair of nitrogenous bases is linked together by three hydrogen bonds within the double-helix structure of a DNA molecule?",
    "options": ["Guanine and Cytosine", "Adenine and Thymine", "Adenine and Uracil", "Guanine and Adenine"],
    "answer": "Guanine and Cytosine"
  },
  {
    "question": "Which structural feature of the mammalian small intestine functions primarily to maximize the surface area available for the absorption of digested food molecules?",
    "options": ["Villi and microvilli", "Crypts of Lieberkühn", "Brunner's glands", "Peristaltic muscle layers"],
    "answer": "Villi and microvilli"
  },
  {
    "question": "An ecologist used the quadrat sampling method to estimate the population density of a weed species in a field. If a total of 150 plants were counted across twenty 1m x 1m quadrats, what is the population density?",
    "options": ["7.5 plants per square metre", "15.0 plants per square metre", "3.0 plants per square metre", "0.13 plants per square metre"],
    "answer": "7.5 plants per square metre"
  },
  {
    "question": "Which of the following functions is performed by the amniotic fluid during the embryonic development of a terrestrial mammal?",
    "options": ["Cushioning the embryo against mechanical shock", "Exchanging metabolic wastes with maternal blood", "Synthesizing red blood cells for fetal circulation", "Transporting oxygenated blood from the placenta"],
    "answer": "Cushioning the embryo against mechanical shock"
  },
  {
    "question": "What structural feature distinguishes the cell wall of a fungus from the cell wall of a typical green plant?",
    "options": ["Fungal cell walls are composed of chitin, while plant cell walls are composed of cellulose", "Fungal cell walls lack structural rigidity compared to plants", "Fungal cell walls contain peptidoglycan instead of structural polysaccharides", "Fungal cell walls are highly permeable to large lipid macromolecules"],
    "answer": "Fungal cell walls are composed of chitin, while plant cell walls are composed of cellulose"
  }, {
    "question": "Which of the following physiological modifications allows the camel to conserve systemic water in an arid environment?",
    "options": ["Excreting highly concentrated urine and dry feces", "Maintaining a constant low body temperature at all times", "Storing large volumes of liquid water directly inside the hump", "Increasing the rate of cutaneous sweating during the day"],
    "answer": "Excreting highly concentrated urine and dry feces"
  },
  {
    "question": "During the transcription phase of protein synthesis, which enzyme is responsible for unwinding the DNA double helix and synthesizing the complementary mRNA strand?",
    "options": ["RNA polymerase", "DNA polymerase", "DNA ligase", "Reverse transcriptase"],
    "answer": "RNA polymerase"
  },
  {
    "question": "A cell with a water potential of -4 bars is placed in a solution with a water potential of -7 bars. What will be the net movement of water molecules?",
    "options": ["Water moves out of the cell, causing it to become flaccid", "Water moves into the cell, causing it to become turgid", "There is no net movement of water because dynamic equilibrium is maintained", "Water moves into the vacuole while solutes move out of the cell"],
    "answer": "Water moves out of the cell, causing it to become flaccid"
  },
  {
    "question": "Which of the following structural modifications is found in the respiratory system of birds to facilitate continuous, unidirectional airflow during flight?",
    "options": ["Air sacs acting as bellows", "Alveoli with high surface area", "Muscular diaphragms for active pumping", "Cutaneous spiracles lining the thorax"],
    "answer": "Air sacs acting as bellows"
  },
  {
    "question": "In the human ABO blood group system, the alleles I^A and I^B exhibit codominance over the recessive allele i. If a child has blood group O, which of the following parental blood group combinations is possible?",
    "options": ["Father Group A (heterozygous) and Mother Group B (heterozygous)", "Father Group AB and Mother Group O", "Father Group A (homozygous) and Mother Group O", "Father Group AB and Mother Group B (homozygous)"],
    "answer": "Father Group A (heterozygous) and Mother Group B (heterozygous)"
  },
  {
    "question": "Which of the following conditions is caused by a deficiency in the secretion of thyroxine hormone in growing human children, leading to stunted physical and mental development?",
    "options": ["Cretinism", "Myxedema", "Gigantism", "Acromegaly"],
    "answer": "Cretinism"
  },
  {
    "question": "During the Krebs cycle (citric acid cycle) in aerobic cellular respiration, how many molecules of carbon dioxide are released per single molecule of acetyl-CoA oxidized?",
    "options": ["2", "4", "3", "1"],
    "answer": "2"
  },
  {
    "question": "Which of the following plant groups is characterized by the absence of true vascular tissues (xylem and phloem) and relies on simple diffusion for internal transport?",
    "options": ["Bryophytes", "Pteridophytes", "Gymnosperms", "Angiosperms"],
    "answer": "Bryophytes"
  },
  {
    "question": "The progressive accumulation of non-biodegradable synthetic pesticides, such as DDT, through successive trophic levels of a food chain is referred to as:",
    "options": ["Biomagnification", "Eutrophication", "Bioremediation", "Niche differentiation"],
    "answer": "Biomagnification"
  },
  {
    "question": "Which of the following structural links connects the muscle tissue directly to the skeletal bone structure in the mammalian musculoskeletal system?",
    "options": ["Tendon", "Ligament", "Cartilage", "Synovial membrane"],
    "answer": "Tendon"
  },
  {
    "question": "In the nitrogen cycle, which group of soil microorganisms converts toxic nitrites (NO2-) into bioavailable nitrates (NO3-)?",
    "options": ["Nitrobacter species", "Nitrosomonas species", "Rhizobium species", "Azotobacter species"],
    "answer": "Nitrobacter species"
  },
  {
    "question": "Which structural part of the mammalian brain acts as the primary coordination center for maintaining posture, balance, and muscular coordination during voluntary movements?",
    "options": ["Cerebellum", "Cerebrum", "Medulla oblongata", "Hypothalamus"],
    "answer": "Cerebellum"
  },
  {
    "question": "What is the primary evolutionary advantage of structural cross-pollination over self-pollination in flowering angiosperms?",
    "options": ["It increases genetic variation among offspring", "It guarantees successful fertilization without vectors", "It reduces the energy cost expended on nectar production", "It eliminates the need for producing pollen grains"],
    "answer": "It increases genetic variation among offspring"
  },
  {
    "question": "Which anatomical structure prevents backflow of blood into the right ventricle when the heart relaxes during ventricular diastole?",
    "options": ["Pulmonary semilunar valve", "Aortic semilunar valve", "Tricuspid valve", "Bicuspid (mitral) valve"],
    "answer": "Pulmonary semilunar valve"
  },
  {
    "question": "In genetic terminology, a single gene mutation that simultaneously exerts multiple, seemingly unrelated phenotypic effects on an organism is described as:",
    "options": ["Pleiotropy", "Epistasis", "Polygenic inheritance", "Incomplete dominance"],
    "answer": "Pleiotropy"
  },
  {
    "question": "Which of the following descriptions best explains the symbiotic relationship between nitrogen-fixing bacteria in the root nodules of leguminous plants?",
    "options": ["Mutualism: Both organisms derive metabolic benefits", "Commensalism: The bacteria benefit while the plant is unaffected", "Parasitism: The plant is slowly harmed by the bacterial colony", "Saprophytism: The bacteria feed on decaying root matter"],
    "answer": "Mutualism: Both organisms derive metabolic benefits"
  },
  {
    "question": "Which of the following plant hormones is primarily responsible for triggering the triple response in seedlings, accelerating fruit ripening, and inducing leaf abscission?",
    "options": ["Ethylene gas", "Gibberellins", "Cytokinins", "Abscisic acid"],
    "answer": "Ethylene gas"
  },
  {
    "question": "In the mammalian eye, which specialized layer contains the photoreceptor rods and cones that convert light energy into electrical nerve impulses?",
    "options": ["Retina", "Choroid", "Sclera", "Cornea"],
    "answer": "Retina"
  },
  {
    "question": "During the first phase of animal embryonic development, the rapid series of mitotic cell divisions that converts a single-celled zygote into a solid ball of cells called a morula is known as:",
    "options": ["Cleavage", "Gastrulation", "Organogenesis", "Differentiation"],
    "answer": "Cleavage"
  },
  {
    "question": "Which of the following excretory structures is found in flatworms (Phylum Platyhelminthes) for regulating osmotic balance and removing metabolic wastes?",
    "options": ["Flame cells", "Nephridia", "Malpighian tubules", "Contractile vacuoles"],
    "answer": "Flame cells"
  },
  {
    "question": "During the process of dynamic secondary growth in the stems of dicotyledonous woody plants, which lateral meristem tissue gives rise to the secondary xylem and secondary phloem?",
    "options": ["Vascular cambium", "Cork cambium (phellogen)", "Apical meristem", "Intercalary meristem"],
    "answer": "Vascular cambium"
  },
  {
    "question": "Which of the following structural components forms the primary framework of the cell membrane according to the Fluid Mosaic Model?",
    "options": ["A phospholipid bilayer embedded with proteins", "A rigid structural layer of cellulose and pectin", "A single sheet of continuous globular proteins", "A matrix of chitin cross-linked with glycoproteins"],
    "answer": "A phospholipid bilayer embedded with proteins"
  },
  {
    "question": "An individual with the genotype AaBb undergoes independent assortment during gametogenesis. What is the expected proportion of 'ab' gametes produced by this individual?",
    "options": ["25%", "50%", "75%", "12.5%"],
    "answer": "25%"
  },
  {
    "question": "Which of the following conditions is characterized by the excessive enrichment of water bodies with nutrients, leading to rapid algal blooms and a catastrophic drop in dissolved oxygen levels?",
    "options": ["Eutrophication", "Bioaccumulation", "Acidification", "Salinization"],
    "answer": "Eutrophication"
  },
  {
    "question": "Which specific dynamic phase of mitotic cell division is marked by the alignment of sister chromatids along the equatorial plate of the cell?",
    "options": ["Metaphase", "Prophase", "Anaphase", "Telophase"],
    "answer": "Metaphase"
  }, {
    "question": "Which of the following processes accounts for the initial movement of water into a dry seed during germination, creating the immense pressure needed to rupture the seed coat?",
    "options": ["Imbibition", "Active transport", "Plasmolysis", "Transpiration pull"],
    "answer": "Imbibition"
  },
  {
    "question": "In the human circulatory system, which specific blood vessel carries deoxygenated blood directly from the digestive tract to the liver for metabolic processing?",
    "options": ["Hepatic portal vein", "Hepatic vein", "Mesenteric artery", "Renal vein"],
    "answer": "Hepatic portal vein"
  },
  {
    "question": "During the mechanism of skeletal muscle contraction, which chemical component uncovers the active binding sites on actin filaments by shifting its position when calcium ions bind?",
    "options": ["Tropomyosin", "Myosin", "Troponin", "Adenosine triphosphate"],
    "answer": "Tropomyosin"
  },
  {
    "question": "A complete blockage of the bile duct in a mammalian digestive system would lead to a significant reduction in the efficiency of digesting which of the following food substrates?",
    "options": ["Lipids", "Proteins", "Complex carbohydrates", "Vitamins"],
    "answer": "Lipids"
  },
  {
    "question": "Which type of structural plant tissue is composed of dead cells with highly lignified, unevenly thickened cell walls that provide mechanical strength to mature non-growing regions?",
    "options": ["Sclerenchyma", "Collenchyma", "Parenchyma", "Chlorenchyma"],
    "answer": "Sclerenchyma"
  },
  {
    "question": "In structural genetics, what name is given to the triplet sequence of nitrogenous bases on a transfer RNA (tRNA) molecule that recognizes and binds to a specific codon on mRNA?",
    "options": ["Anticodon", "Cistron", "Operon", "Exon"],
    "answer": "Anticodon"
  },
  {
    "question": "Which of the following internal structural components functions as a specialized calcium storage site inside resting mammalian muscle fibers?",
    "options": ["Sarcoplasmic reticulum", "Golgi apparatus", "Mitochondrial matrix", "Lysosome"],
    "answer": "Sarcoplasmic reticulum"
  },
  {
    "question": "An evolutionary mechanism where two unrelated species independently develop similar physical adaptations because they occupy identical environmental niches is called:",
    "options": ["Convergent evolution", "Divergent evolution", "Allopatric speciation", "Coevolution"],
    "answer": "Convergent evolution"
  },
  {
    "question": "In a legal paternity dispute, a child is found to have blood group AB. If the mother has blood group A, which of the following blood groups could the true biological father NOT belong to?",
    "options": ["Group O", "Group B", "Group AB", "Group B (heterozygous)"],
    "answer": "Group O"
  },
  {
    "question": "Which of the following endocrine glands regulates systemic basal metabolic rate by secreting hormones that stimulate cellular oxidation throughout the body?",
    "options": ["Thyroid gland", "Adrenal medulla", "Pituitary gland", "Pancreas"],
    "answer": "Thyroid gland"
  },
  {
    "question": "During the carbon-fixation stage (Calvin cycle) of photosynthesis, what is the initial 5-carbon compound that accepts incoming molecules of carbon dioxide?",
    "options": ["Ribulose 1,5-bisphosphate", "Phosphoglycerate", "Glyceraldehyde 3-phosphate", "Oxaloacetate"],
    "answer": "Ribulose 1,5-bisphosphate"
  },
  {
    "question": "Which structural structure regulates the opening and closing of stomata in plant leaves by altering its internal turgor pressure in response to light variations?",
    "options": ["Guard cells", "Subsidiary cells", "Lenticels", "Trichomes"],
    "answer": "Guard cells"
  },
  {
    "question": "In the carbon cycle, which of the following biological processes acts as the primary pathway for returning carbon atoms from organic compounds back to atmospheric carbon dioxide?",
    "options": ["Cellular respiration", "Photosynthesis", "Nitrification", "Sedimentation"],
    "answer": "Cellular respiration"
  },
  {
    "question": "Which of the following specialized sense organs allows fish to detect low-frequency vibrations and pressure changes in their aquatic environment?",
    "options": ["Lateral line system", "Ampullae of Lorenzini", "Statocysts", "Tympanic membrane"],
    "answer": "Lateral line system"
  },
  {
    "question": "A genetic condition where a segment of a chromosome breaks off, flips upside down, and flips back into its original position is classified as which type of structural mutation?",
    "options": ["Inversion", "Translocation", "Deletion", "Duplication"],
    "answer": "Inversion"
  },
  {
    "question": "Which of the following components forms the protective, hard outer covering of a typical green plant seed, developing directly from the integuments of the ovule?",
    "options": ["Testa", "Endosperm", "Cotyledon", "Radicle"],
    "answer": "Testa"
  },
  {
    "question": "What happens to the rate of transpiration from a terrestrial plant leaf if the surrounding relative atmospheric humidity increases significantly while other factors stay constant?",
    "options": ["It decreases because the water potential gradient narrows", "It increases because water molecules evaporate faster", "It remains constant because guard cells close completely", "It fluctuates wildly due to internal osmotic shocks"],
    "answer": "It decreases because the water potential gradient narrows"
  },
  {
    "question": "Which enzyme is secreted in an inactive form in the stomach of mammalian infants to specifically break down and curdle milk proteins?",
    "options": ["Rennin", "Pepsin", "Trypsin", "Amylase"],
    "answer": "Rennin"
  },
  {
    "question": "In structural cell biology, which membrane-bound organelle houses specialized hydrolytic enzymes responsible for intracellular digestion and programmatic autolysis?",
    "options": ["Lysosome", "Peroxisome", "Ribosome", "Centrosome"],
    "answer": "Lysosome"
  },
  {
    "question": "During the complex structural mechanism of urine formation, what principal force drives fluid across the glomerular walls into the Bowman's capsule space?",
    "options": ["Glomerular hydrostatic blood pressure", "Osmotic suction of plasma proteins", "Active cellular transport lines", "Capillary filtration coefficients"],
    "answer": "Glomerular hydrostatic blood pressure"
  },
  {
    "question": "Which plant hormone acts antagonistically to gibberellins and cytokinins by maintaining seed dormancy, accelerating aging, and closing stomata during drought stress?",
    "options": ["Abscisic acid", "Indoleacetic acid", "Zeatin", "Ethephon"],
    "answer": "Abscisic acid"
  },
  {
    "question": "A type of chromosomal abnormality characterized by having an abnormal number of chromosomes that is not an exact multiple of the haploid set (e.g., 2n + 1) is known as:",
    "options": ["Aneuploidy", "Polyploidy", "Euploidy", "Triploidy"],
    "answer": "Aneuploidy"
  },
  {
    "question": "Which of the following biological communities represents the final, stable, and self-sustaining stage achieved at the end of ecological succession in an ecosystem?",
    "options": ["Climax community", "Pioneer community", "Seral stage", "Benthic community"],
    "answer": "Climax community"
  },
  {
    "question": "During the cell cycle, the replication of cellular DNA to create duplicate sets of chromosomes takes place exclusively within which specific sub-phase of interphase?",
    "options": ["S phase", "G1 phase", "G2 phase", "M phase"],
    "answer": "S phase"
  },
  {
    "question": "Which structural modification allows mammalian erythrocytes (red blood cells) to maximize their internal space for packaging hemoglobin molecules?",
    "options": ["Loss of the nucleus and mitochondria at maturity", "Adopting a spherical shape with thick walls", "Developing extensive networks of microvilli", "Synthesizing large vacuoles for fluid storage"],
    "answer": "Loss of the nucleus and mitochondria at maturity"
  }, {
    "question": "Which of the following behavioral or physiological features represents a structural adaptation of a typical xerophytic plant to minimize transpiration in an arid habitat?",
    "options": ["Sunken stomata covered with epidermal hairs", "Broad leaves with thin waxy cuticles", "An extensive system of large air spaces in the cortex", "Absence of mechanical tissues like sclerenchyma"],
    "answer": "Sunken stomata covered with epidermal hairs"
  },
  {
    "question": "During the prophase I stage of meiosis, the homologous chromosomes pair up in a process called synapsis. What is the evolutionary significance of the subsequent chiasmata formation?",
    "options": ["It allows genetic recombination through crossing over", "It triggers the immediate replication of centromeres", "It ensures the separation of sister chromatids to opposite poles", "It converts the diploid cell directly into four identical gametes"],
    "answer": "It allows genetic recombination through crossing over"
  },
  {
    "question": "In the human digestive system, what is the role of bile salts during the chemical processing of ingested lipids?",
    "options": ["Emulsifying large fat globules to increase surface area for lipase", "Chemically hydrolyzing triglycerides into glycerol and fatty acids", "Activating inactive pepsinogen into its active form, pepsin", "Lowering the pH of the duodenum to provide an acidic environment"],
    "answer": "Emulsifying large fat globules to increase surface area for lipase"
  },
  {
    "question": "Which of the following processes describes the mechanism by which terrestrial plants lose liquid water in the form of droplets from specialized pores called hydathodes?",
    "options": ["Guttation", "Transpiration", "Evaporation", "Imbibition"],
    "answer": "Guttation"
  },
  {
    "question": "A cell containing eight chromosomes at the start of interphase undergoes a complete mitotic division. How many chromosomes will be present in each of the resulting daughter cells?",
    "options": ["8", "4", "16", "2"],
    "answer": "8"
  },
  {
    "question": "In the structural taxonomy of living organisms, which of the following characteristics distinguishes members of the Phylum Arthropoda from members of the Phylum Annelida?",
    "options": ["Possession of a jointed exoskeleton", "Presence of a metamerically segmented body", "A fluid-filled true coelom acting as a hydrostatic skeleton", "Bilateral symmetry along the longitudinal axis"],
    "answer": "Possession of a jointed exoskeleton"
  },
  {
    "question": "During the mammalian respiratory cycle, which mechanical event occurs simultaneously with the contraction of the external intercostal muscles and the flattening of the diaphragm?",
    "options": ["Intra-thoracic volume increases, lowering pressure to cause inhalation", "Intra-thoracic volume decreases, raising pressure to cause exhalation", "The rib cage moves downward and inward, compressing the lungs", "Elastic recoil of the lung tissue forces air out through the trachea"],
    "answer": "Intra-thoracic volume increases, lowering pressure to cause inhalation"
  },
  {
    "question": "Which of the following plant movements is a non-directional turgor-driven response triggered by mechanical touch or vibration, as observed in the sensitive plant (Mimosa pudica)?",
    "options": ["Seismonastic movement", "Thigmotropic movement", "Photonastic movement", "Hydrotropic movement"],
    "answer": "Seismonastic movement"
  },
  {
    "question": "In mammalian blood circulation, which specific vessel is responsible for transporting oxygenated blood directly from the lungs back to the left atrium of the heart?",
    "options": ["Pulmonary vein", "Pulmonary artery", "Vena cava", "Hepatic vein"],
    "answer": "Pulmonary vein"
  },
  {
    "question": "Which type of ecological relationship is exhibited between a tapeworm residing inside the human ileum and the human host?",
    "options": ["Endoparasitism", "Ectoparasitism", "Commensalism", "Saprophytism"],
    "answer": "Endoparasitism"
  },
  {
    "question": "During the biochemistry of aerobic respiration, where exactly within the eukaryotic cell structure are the enzymes of the Electron Transport Chain localized?",
    "options": ["The inner mitochondrial membrane (cristae)", "The fluid-filled mitochondrial matrix", "The granular cytoplasm of the cell", "The rough endoplasmic reticulum surface"],
    "answer": "The inner mitochondrial membrane (cristae)"
  },
  {
    "question": "Which of the following hormones is secreted by the beta cells of the islets of Langerhans in the pancreas to lower elevated systemic blood glucose levels?",
    "options": ["Insulin", "Glucagon", "Adrenaline", "Thyroxine"],
    "answer": "Insulin"
  },
  {
    "question": "An organism is found to have cell walls made of cellulose, absorbs nutrients heterotrophically via extracellular digestion, and forms an extensive network of hyphae. This organism should be classified under which kingdom?",
    "options": ["Fungi", "Plantae", "Animalia", "Protista"],
    "answer": "Fungi"
  },
  {
    "question": "Which evolutionary theory states that long periods of apparent evolutionary stability (stasis) are interrupted by brief, rapid intervals of speciation?",
    "options": ["Punctuated equilibrium", "Phletic gradualism", "Lamarckian inheritance", "Orthogenesis"],
    "answer": "Punctuated equilibrium"
  },
  {
    "question": "In a laboratory experiment, a solution containing reducing sugars is boiled with Benedict's solution. What is the expected color transition sequence if a high concentration of reducing sugar is present?",
    "options": ["Blue -> Green -> Yellow -> Brick-red precipitate", "Blue -> Purple -> Violet -> Clear solution", "Clear -> Milky white emulsion -> Yellow", "Yellow -> Dark blue-black solution"],
    "answer": "Blue -> Green -> Yellow -> Brick-red precipitate"
  },
  {
    "question": "Which part of the mammalian ear houses the specialized organ of Corti containing sensory hair cells that translate mechanical fluid vibrations into nerve impulses?",
    "options": ["Cochlea", "Semicircular canals", "Tympanic membrane", "Ossicles"],
    "answer": "Cochlea"
  },
  {
    "question": "During embryonic development in flowering plants, the primary endosperm nucleus undergoes triple fusion. What is the ploidy level of the resulting endosperm tissue?",
    "options": ["Triploid (3n)", "Diploid (2n)", "Haploid (n)", "Tetraploid (4n)"],
    "answer": "Triploid (3n)"
  },
  {
    "question": "Which of the following soil conditions directly promotes the biological activity of denitrifying bacteria, leading to a loss of fertile soil nitrogen?",
    "options": ["Waterlogged, anaerobic soil conditions", "Well-aerated, loose agricultural soil", "Highly alkaline, dry desert sand", "Soil rich in organic manure and oxygen"],
    "answer": "Waterlogged, anaerobic soil conditions"
  },
  {
    "question": "A structural modification found in the respiratory lungs of amphibians and reptiles to provide a large surface-to-volume ratio for gas exchange is the presence of internal walls called:",
    "options": ["Septa", "Alveoli", "Tracheoles", "Bronchioles"],
    "answer": "Septa"
  },
  {
    "question": "Which genetic mutation occurs when an individual inherits an extra chromosome 21, resulting in a total count of 47 chromosomes (trisomy 21)?",
    "options": ["Down syndrome", "Klinefelter syndrome", "Turner syndrome", "Sickle cell anemia"],
    "answer": "Down syndrome"
  },
  {
    "question": "In structural botany, the specialized tissue found within the vascular bundle that transports synthesized organic solutes (sucrose and amino acids) from source to sink is called the:",
    "options": ["Phloem", "Xylem", "Pith", "Cortex"],
    "answer": "Phloem"
  },
  {
    "question": "Which of the following sensory receptors is responsible for monitoring internal variations in osmotic pressure within mammalian blood vessels?",
    "options": ["Osmoreceptors", "Chemoreceptors", "Baroreceptors", "Thermoreceptors"],
    "answer": "Osmoreceptors"
  },
  {
    "question": "What happens to the volumetric output of water from a freshwater Amoeba's contractile vacuole if it is transferred from its native pond water into a hypertonic salt solution?",
    "options": ["The rate of vacuolar filling and discharge slows down or stops", "The vacuole pumps faster to prevent the cell from bursting", "The cell immediately undergoes lysis due to rapid water influx", "Solutes are actively pumped out of the vacuole instead of water"],
    "answer": "The rate of vacuolar filling and discharge slows down or stops"
  },
  {
    "question": "Which of the following structural links connects a skeletal bone to another skeletal bone across a movable joint cavity?",
    "options": ["Ligament", "Tendon", "Cartilage", "Fascia"],
    "answer": "Ligament"
  },
  {
    "question": "In the ecological study of biotic communities, a species whose presence and activity exerts an overriding structural influence on maintaining the ecosystem's diversity is called a:",
    "options": ["Keystone species", "Pioneer species", "Indicator species", "Endemic species"],
    "answer": "Keystone species"
  },{
    "question": "Which of the following descriptions accurately describes the behavior of chromosomes during the Anaphase II stage of meiotic cell division?",
    "options": ["Sister chromatids separate and move toward opposite poles", "Homologous chromosome pairs separate and move to opposite poles", "Chromosomes align perfectly along the equatorial plate of the cell", "Chiasmata form between non-sister chromatids of a bivalent"],
    "answer": "Sister chromatids separate and move toward opposite poles"
  },
  {
    "question": "In the human endocrine system, which hormone is secreted by the corpus luteum inside the ovary to maintain the structural vascularity of the uterine lining for implantation?",
    "options": ["Progesterone", "Estrogen", "Luteinizing hormone", "Follicle-stimulating hormone"],
    "answer": "Progesterone"
  },
  {
    "question": "A mammalian liver cells' capacity to detoxify metabolic wastes, drugs, and alcohol is directly attributed to the abundance of which internal organelle?",
    "options": ["Smooth endoplasmic reticulum", "Rough endoplasmic reticulum", "Golgi apparatus", "Lysosome"],
    "answer": "Smooth endoplasmic reticulum"
  },
  {
    "question": "Which type of ecological isolation barrier prevents interbreeding because two closely related species mate at entirely different times of the year?",
    "options": ["Temporal isolation", "Behavioral isolation", "Mechanical isolation", "Geographical isolation"],
    "answer": "Temporal isolation"
  },
  {
    "question": "During the chemical digestion of nutrients in the mammalian alimentary canal, which enzyme is responsible for hydrolyzing polypeptide chains into individual amino acids?",
    "options": ["Peptidase", "Pepsin", "Trypsin", "Amylase"],
    "answer": "Peptidase"
  },
  {
    "question": "Which of the following anatomical modifications allows desert rodents, such as the kangaroo rat, to produce highly concentrated urine?",
    "options": ["An exceptionally long loop of Henle", "An enlarged Bowman's capsule", "A shortened proximal convoluted tubule", "A highly branched network of glomeruli"],
    "answer": "An exceptionally long loop of Henle"
  },
  {
    "question": "During the structural adaptation of deep-sea marine bony fishes, how do they maintain osmotic balance against a highly hypertonic external environment?",
    "options": ["Drinking seawater and actively excreting salt ions through their gills", "Absorbing water through their skin and producing copious dilute urine", "Retaining high concentrations of urea in their blood to match seawater", "Eliminating salt exclusively through highly vascularized contractile vacuoles"],
    "answer": "Drinking seawater and actively excreting salt ions through their gills"
  },
  {
    "question": "Which of the following chemical bonds maintains the structural stability of the secondary alpha-helix configuration of a protein molecule?",
    "options": ["Hydrogen bonds between peptide groups", "Disulfide bridges between cysteine residues", "Ionic interactions between acidic and basic chains", "Covalent peptide bonds linking adjacent amino acids"],
    "answer": "Hydrogen bonds between peptide groups"
  },
  {
    "question": "In the evolutionary mechanism of Lamarckism, the concept that modifications developed during an organism's lifetime can be passed to its offspring is called the theory of:",
    "options": ["Inheritance of acquired characters", "Natural selection", "Use and disuse of organs", "Survival of the fittest"],
    "answer": "Inheritance of acquired characters"
  },
  {
    "question": "Which specialized cell layer in the primary root structure of a dicotyledonous plant regulates the entry of water and dissolved mineral ions into the vascular cylinder via Casperian strips?",
    "options": ["Endodermis", "Pericycle", "Epidermis", "Cortex"],
    "answer": "Endodermis"
  },
  {
    "question": "A complete absence of magnesium ions in the soil solution within an agricultural field would directly disrupt which physiological process in green crops?",
    "options": ["Chlorophyll synthesis, leading to severe chlorosis", "Cellular respiration, blocking ATP generation", "Nitrogen fixation inside root nodule networks", "Photolytic cleavage of water molecules during photosynthesis"],
    "answer": "Chlorophyll synthesis, leading to severe chlorosis"
  },
  {
    "question": "Which of the following blood clotting factors converts soluble fibrinogen into insoluble fibrin strands to form a structural network over a wound site?",
    "options": ["Thrombin", "Prothrombin", "Thromboplastin", "Calcium ions"],
    "answer": "Thrombin"
  },
  {
    "question": "What is the phenotypic outcome when a pure-breeding red snapdragon flower is crossed with a pure-breeding white snapdragon flower, demonstrating incomplete dominance?",
    "options": ["All offspring produce pink flowers", "All offspring produce red flowers", "3 red flowers : 1 white flower", "1 red flower : 2 pink flowers : 1 white flower"],
    "answer": "All offspring produce pink flowers"
  },
  {
    "question": "Which structural type of respiratory pigment is bound inside the blood plasma of earthworms (Phylum Annelida) to facilitate systemic oxygen transport?",
    "options": ["Hemoglobin", "Hemocyanin", "Hemerythrin", "Chlorocruorin"],
    "answer": "Hemoglobin"
  },
  {
    "question": "The dynamic physiological mechanism by which an organism maintains a stable and constant internal environment despite fluctuating external parameters is known as:",
    "options": ["Homeostasis", "Osmoregulation", "Metabolism", "Acclimatization"],
    "answer": "Homeostasis"
  },
  {
    "question": "Which of the following conditions represents a common biotic limiting factor that regulates the population size of a species within a stable community?",
    "options": ["Intraspecific competition for nesting sites", "Variations in seasonal atmospheric temperature", "The total amount of annual rainfall received", "Slight variations in soil pH across the habitat"],
    "answer": "Intraspecific competition for nesting sites"
  },
  {
    "question": "During the structural process of secondary growth in woody perennial dicot plants, which tissue gives rise to the protective outer cork layer (bark)?",
    "options": ["Phellogen (cork cambium)", "Vascular cambium", "Procambium", "Protoderm"],
    "answer": "Phellogen (cork cambium)"
  },
  {
    "question": "Which structural modification protects the delicate growing tip of a primary root as it pushes through abrasive abrasive soil particles?",
    "options": ["Root cap", "Zone of elongation", "Root hair zone", "Apical meristem region"],
    "answer": "Root cap"
  },
  {
    "question": "Which component of the mammalian peripheral nervous system is responsible for accelerating the heart rate and dilating the bronchioles during an emergency 'fight-or-flight' scenario?",
    "options": ["Sympathetic nervous system", "Parasympathetic nervous system", "Somatic nervous system", "Central nervous system"],
    "answer": "Sympathetic nervous system"
  },
  {
    "question": "A single strand of messenger RNA (mRNA) contains the base sequence 5'-AUG-CCG-UAA-3'. What would be the exact complementary sequence on the template DNA strand?",
    "options": ["3'-TAC-GGC-ATT-5'", "3'-UAC-GGC-AUU-5'", "5'-TAC-GGC-ATT-3'", "3'-ATG-CCG-TAA-5'"],
    "answer": "3'-TAC-GGC-ATT-5'"
  },
  {
    "question": "Which group of structural plant tissues is characterized by possessing thin cellulose cell walls and retaining a permanent capacity for active mitotic cell division?",
    "options": ["Meristematic tissue", "Parenchyma tissue", "Collenchyma tissue", "Sclerenchyma tissue"],
    "answer": "Meristematic tissue"
  },
  {
    "question": "The primary role of the mammalian placenta during embryonic development is to facilitate which of the following activities?",
    "options": ["Exchange of nutrients, gases, and metabolic wastes between maternal and fetal blood", "Production of amniotic fluid to shield the fetus from mechanical shock", "Direct fusion of maternal and fetal circulatory loops to maximize oxygen flow", "Synthesizing maternal hormones to initiate the early stages of cleavage"],
    "answer": "Exchange of nutrients, gases, and metabolic wastes between maternal and fetal blood"
  },
  {
    "question": "Which structural characteristic distinguishes a typical monocotyledonous plant leaf from a dicotyledonous plant leaf?",
    "options": ["Parallel venation patterns", "Reticulate venation patterns", "Presence of a distinct petiole", "Dorsiventral arrangement of mesophyll layers"],
    "answer": "Parallel venation patterns"
  },
  {
    "question": "During the operational nitrogen cycle, which biological process describes the conversion of organic nitrogen from decaying matter into ammonium compounds?",
    "options": ["Ammonification", "Nitrification", "Denitrification", "Nitrogen fixation"],
    "answer": "Ammonification"
  },
  {
    "question": "Which specialized organelle inside eukaryotic cells houses the machinery for modifying, sorting, packaging, and secretory distribution of synthesized macromolecules?",
    "options": ["Golgi apparatus", "Endoplasmic reticulum", "Peroxisome", "Nucleolus"],
    "answer": "Golgi apparatus"
  }, {
    "question": "Which of the following describes the operational mechanism of a classic negative feedback loop within mammalian homeostatic control systems?",
    "options": ["A deviation from the normal set point triggers responses that reverse the initial change", "An initial stimulus triggers cascades that continually amplify the deviation", "The receptor directly executes metabolic work bypassing regulatory control centers", "The system shuts down entirely until an external stimulus clears the error"],
    "answer": "A deviation from the normal set point triggers responses that reverse the initial change"
  },
  {
    "question": "During the structural process of mammalian respiration, the peripheral chemoreceptors located within the carotid and aortic bodies are primarily sensitive to changes in which parameter?",
    "options": ["Hydrogen ion concentration and partial pressure of carbon dioxide in the blood", "The total concentration of dissolved oxyhemoglobin inside systemic veins", "Partial pressure of atmospheric nitrogen inhaled through the nasal passage", "The total structural capacity of the lungs during a forced exhalation cycle"],
    "answer": "Hydrogen ion concentration and partial pressure of carbon dioxide in the blood"
  },
  {
    "question": "In the structural anatomy of the mammalian brain, which specific tract of myelinated nerve fibers connects the left and right cerebral hemispheres to facilitate interhemispheric communication?",
    "options": ["Corpus callosum", "Medulla oblongata", "Pons Varolii", "Optic chiasma"],
    "answer": "Corpus callosum"
  },
  {
    "question": "Which type of ecological survivorship curve is characteristic of species that produce massive numbers of offspring but provide zero parental care, resulting in high juvenile mortality?",
    "options": ["Type III curve", "Type I curve", "Type II curve", "Linear diagonal curve"],
    "answer": "Type III curve"
  },
  {
    "question": "During the electron transport chain phase of cellular respiration, what is the ultimate biochemical role performed by molecular oxygen molecules?",
    "options": ["Serving as the final electron acceptor, combining with protons to form water", "Cleaving glucose molecules into two three-carbon pyruvate chains", "Activating the entry of acetyl-CoA into the mitochondrial matrix", "Phosphorylating adenosine diphosphate directly inside the cytoplasm"],
    "answer": "Serving as the final electron acceptor, combining with protons to form water"
  },
  {
    "question": "Which of the following modifications allows the structural root systems of mangrove plants (Rhizophora species) to survive in anaerobic, waterlogged coastal mud?",
    "options": ["Pneumatophores protruding upward to absorb atmospheric oxygen", "Deep taproots extending down to fresh underground water tables", "Vascular bundles composed entirely of dead sclerenchyma cells", "Absence of a protective root cap to maximize salt excretion rates"],
    "answer": "Pneumatophores protruding upward to absorb atmospheric oxygen"
  },
  {
    "question": "A mutation that changes a single nucleotide codon such that it now codes for a premature stop codon, terminating the polypeptide chain prematurely, is classified as a:",
    "options": ["Nonsense mutation", "Missense mutation", "Silent mutation", "Frameshift mutation"],
    "answer": "Nonsense mutation"
  },
  {
    "question": "Which of the following digestive enzymes is secreted by the mammalian exocrine pancreas into the duodenum to hydrolyze intact starch molecules into maltose?",
    "options": ["Pancreatic amylase", "Salivary amylase", "Maltase", "Sucrase"],
    "answer": "Pancreatic amylase"
  },
  {
    "question": "In a classical test-cross designed to determine whether a dominant phenotypic individual is homozygous or heterozygous, the mystery individual must be mated with an individual of which known genotype?",
    "options": ["Homozygous recessive", "Homozygous dominant", "Heterozygous", "Hemizygous wild-type"],
    "answer": "Homozygous recessive"
  },
  {
    "question": "Which structural class of organic molecules forms the primary structural components of plant waxy cuticles, functioning to limit non-stomatal transpiration?",
    "options": ["Lipids", "Carbohydrates", "Proteins", "Nucleic acids"],
    "answer": "Lipids"
  },
  {
    "question": "During the light-independent reactions of photosynthesis, which specific enzyme catalyzes the initial fixation of carbon dioxide to ribulose 1,5-bisphosphate?",
    "options": ["RuBisCO", "PEP carboxylase", "ATP synthase", "NADP reductase"],
    "answer": "RuBisCO"
  },
  {
    "question": "Which specialized cell types found within the mammalian stomach lining are responsible for the active synthesis and secretion of hydrochloric acid?",
    "options": ["Parietal (oxyntic) cells", "Chief (zymogenic) cells", "Goblet cells", "G cells"],
    "answer": "Parietal (oxyntic) cells"
  },
  {
    "question": "In structural taxonomy, which architectural feature distinguishes organisms classified in the Class Insecta from those in the Class Arachnida?",
    "options": ["Division of the body into three tagmata (head, thorax, abdomen)", "Possession of an exoskeleton made entirely of chitinous plates", "The presence of jointed appendages modified for locomotion", "An open circulatory system featuring a dorsal tubular heart line"],
    "answer": "Division of the body into three tagmata (head, thorax, abdomen)"
  },
  {
    "question": "Which of the following processes describes the evolutionary mechanism whereby a single ancestral species rapidly diversifies into a large variety of new forms to fill distinct ecological niches?",
    "options": ["Adaptive radiation", "Convergent evolution", "Sympatric speciation", "Genetic drift"],
    "answer": "Adaptive radiation"
  },
  {
    "question": "During the physiological mechanism of hearing, which structural component translates the mechanical oscillations of the middle ear ossicles directly into the fluid of the inner ear?",
    "options": ["Oval window", "Round window", "Tympanic membrane", "Eustachian tube"],
    "answer": "Oval window"
  },
  {
    "question": "What is the primary function performed by the tapetum layer within the structural microsporangium (anther) of a flowering plant?",
    "options": ["Providing nutrition to developing microspores and pollen grains", "Dehiscing mechanically along the line of weakness to release pollen", "Attracting insect vectors via the synthesis of fragrant volatile oils", "Executing meiotic divisions to form haploid generative nuclei"],
    "answer": "Providing nutrition to developing microspores and pollen grains"
  },
  {
    "question": "Which structural modification allows mammalian cardiac muscle tissue to achieve rapid, synchronized propagation of electrical impulses across the entire myocardium?",
    "options": ["Intercalated discs with gap junctions", "Extensive layers of multi-nucleated cells", "Absence of a sarcoplasmic reticulum structure", "Exclusive reliance on anaerobic glycolytic pathways"],
    "answer": "Intercalated discs with gap junctions"
  },
  {
    "question": "In the structural management of blood pressure, which hormone is secreted by the juxtaglomerular apparatus of the kidney when systemic perfusion pressure drops?",
    "options": ["Renin", "Antidiuretic hormone", "Epinephrine", "Thyroxine"],
    "answer": "Renin"
  },
  {
    "question": "Which type of structural chromosome mutation involves a segment of one chromosome breaking off and attaching to a completely non-homologous chromosome?",
    "options": ["Translocation", "Inversion", "Duplication", "Deletion"],
    "answer": "Translocation"
  },
  {
    "question": "During the operational carbon cycle, what unique metabolic process allows methanogenic archaebacteria to return carbon to the atmosphere under strict anaerobic conditions?",
    "options": ["Reduction of carbon dioxide or acetate to methane gas", "Fixation of free carbon dioxide into complex carbohydrates", "Hydrolysis of cellulose arrays inside terrestrial soil profiles", "Oxidation of methane molecules directly to carbon dioxide gas"],
    "answer": "Reduction of carbon dioxide or acetate to methane gas"
  },
  {
    "question": "Which of the following plant horomones operates to delay senescence in leaf tissues, stimulate lateral bud development, and promote active cell division?",
    "options": ["Cytokinins", "Abscisic acid", "Auxins", "Gibberellins"],
    "answer": "Cytokinins"
  },
  {
    "question": "In the human immune response, which specific cell line transforms into plasma cells that actively synthesize and secrete large quantities of highly specific circulating antibodies?",
    "options": ["B lymphocytes", "T helper cells", "Cytotoxic T cells", "Natural killer cells"],
    "answer": "B lymphocytes"
  },
  {
    "question": "Which morphological feature uniquely characterizes the leaf architecture of C4 plants, providing a structural adaptation to minimize photorespiration under high temperatures?",
    "options": ["Kranz anatomy featuring prominent bundle-sheath cells", "A completely undifferentiated palisade mesophyll array", "Sunken stomata restricted exclusively to the upper epidermis", "Absence of functioning vascular chloroplast systems"],
    "answer": "Kranz anatomy featuring prominent bundle-sheath cells"
  },
{
    question: "WAEC Biology: The association between a sea anemone and a hermit crab, where both organisms benefit from the relationship but can live apart, is:",
    options: ["A. Mutualism", "B. Protocooperation", "C. Commensalism", "D. Parasitism"],
    answer: "B. Protocooperation"
},


{
    question: "WAEC Biology: The primary organic end-product of lipid or fat digestion after chemical breakdown by lipase enzymes is a mixture of:",
    options: ["A. Amino acids and glucose", "B. Fatty acids and glycerol", "C. Maltose and sucrose", "D. Peptides and peptones"],
    answer: "B. Fatty acids and glycerol"
},
{
    question: "WAEC Biology: The structural adaptations that increase the surface area for absorption of digested food materials inside the human small intestine are:",
    options: ["A. Alveoli", "B. Nephrons", "C. Villi", "D. Stomata"],
    answer: "C. Villi"
},
{
    question: "WAEC Biology: The complex organ that performs deamination, which is the chemical breakdown of excess amino acids into urea, is the:",
    options: ["A. Kidney", "B. Liver", "C. Pancreas", "D. Spleen"],
    answer: "B. Liver"
},
{
    question: "WAEC Biology: The respiratory structures used for gaseous exchange by adult terrestrial insects are called:",
    options: ["A. Tracheae", "B. Book lungs", "C. Gills", "D. Bronchioles"],
    answer: "A. Tracheae"
},
{
    question: "WAEC Biology: The physical movement of air or water across a respiratory surface to maintain a steep concentration gradient is known as:",
    options: ["A. Respiration", "B. Inhalation", "C. Ventilation", "D. Exhalation"],
    answer: "C. Ventilation"
},
{
    question: "WAEC Biology: The main blood vessel that returns oxygenated blood from the lungs directly back into the left atrium of the mammalian heart is the:",
    options: ["A. Pulmonary artery", "B. Pulmonary vein", "C. Vena cava", "D. Aorta"],
    answer: "B. Pulmonary vein"
},
{
    question: "WAEC Biology: The structural cellular components of mammalian blood that are responsible for initiating blood clotting at a wound site are:",
    options: ["A. Red blood cells", "B. White blood cells", "C. Blood platelets (Thrombocytes)", "D. Phagocytes"],
    answer: "C. Blood platelets (Thrombocytes)"
}, {
    question: "In a case of recessive epistasis, a cross between two double heterozygotes (AaBb × AaBb) for a pigment gene produces a phenotypic ratio of:",
    options: ["9:3:3:1", "9:3:4", "12:3:1", "15:1"],
    answer: "9:3:4"
  },
  {
    question: "During oxidative phosphorylation in aerobic respiration, protons are pumped across the inner mitochondrial membrane into which specific compartment?",
    options: ["Mitochondrial matrix", "Cytosol", "Intermembrane space", "Stroma"],
    answer: "Intermembrane space"
  },
  {
    question: "The stable and self-sustaining community that develops at the end of a primary ecological succession is known as the:",
    options: ["Climax community", "Pioneer community", "Seral community", "Biomassa community"],
    answer: "Climax community"
  },
  {
    question: "According to the pressure-flow hypothesis, organic solutes move through the phloem sieve tubes due to a hydrostatic pressure gradient generated by:",
    options: [
      "Active transport of water into the sink",
      "Transpirational pull from leaf mesophyll cells",
      "Root pressure forcing mineral ions upward",
      "Osmotic loading of sucrose at the source and unloading at the sink"
    ],
    answer: "Osmotic loading of sucrose at the source and unloading at the sink"
  },
  {
    question: "The primary function of the loop of Henle in the mammalian nephron is to establish an osmotic gradient in the renal medulla, which is essential for:",
    options: [
      "Filtration of large plasma proteins",
      "Concentration of urine and water conservation",
      "Secretion of excess hydrogen ions",
      "Active uptake of glucose and amino acids"
    ],
    answer: "Concentration of urine and water conservation"
  },
  {
    question: "During the repolarization phase of an action potential in a neuron, the membrane potential returns toward resting state primarily due to:",
    options: [
      "Efflux of potassium ions (K+) through voltage-gated channels",
      "Influx of sodium ions (Na+) through voltage-gated channels",
      "Active transport via the sodium-potassium pump alone",
      "Influx of chloride ions (Cl-) into the axon"
    ],
    answer: "Efflux of potassium ions (K+) through voltage-gated channels"
  },
  {
    question: "If the recombination frequency between two linked gene loci A and B is 12%, the distance between them on the chromosome map is expressed as:",
    options: ["0.12 map units", "120 centimorgans", "12 map units (centimorgans)", "24 map units"],
    answer: "12 map units (centimorgans)"
  },
  {
    question: "A drastic reduction in population size due to a natural disaster that alters allele frequencies randomly is known as:",
    options: ["The founder effect", "Directional selection", "Gene flow", "The bottleneck effect"],
    answer: "The bottleneck effect"
  },
  {
    question: "During human oogenesis, the unequal cytokinesis that accompanies meiosis results in the production of one functional ovum and:",
    options: ["One large polar body", "Three non-functional polar bodies", "Four equal-sized gametes", "Two secondary oocytes"],
    answer: "Three non-functional polar bodies"
  },
  {
    question: "Cell-mediated immunity is primarily orchestrated by which type of lymphocytes that mature in the thymus gland?",
    options: ["T-lymphocytes (T-cells)", "B-lymphocytes (B-cells)", "Plasma cells", "Natural killer cells"],
    answer: "T-lymphocytes (T-cells)"
  },
  {
    question: "Short-day plants flower when the length of uninterrupted darkness is:",
    options: [
      "Less than a critical minimum threshold",
      "Equal to zero hours",
      "Greater than a critical minimum threshold",
      "Irrelevant to the phytochrome pigment status"
    ],
    answer: "Greater than a critical minimum threshold"
  },
  {
    question: "The initial glycosylation (addition of short-chain sugars) of newly synthesized proteins destined for secretion occurs inside the lumen of the:",
    options: ["Nucleolus", "Peroxisome", "Smooth endoplasmic reticulum", "Rough endoplasmic reticulum"],
    answer: "Rough endoplasmic reticulum"
  },
  {
    question: "Biological nitrogen fixation by Rhizobium bacteria in root nodules of legumes is catalyzed by the oxygen-sensitive enzyme:",
    options: ["Amylase", "Nitrogenase", "Nitrate reductase", "DNA polymerase"],
    answer: "Nitrogenase"
  },
  {
    question: "During ventricular systole in the mammalian cardiac cycle, which heart valves are forced open to allow blood ejection?",
    options: [
      "Semilunar valves (aortic and pulmonary)",
      "Atrioventricular valves (bicuspid and tricuspid)",
      "Sinoatrial valves",
      "Coronary valves"
    ],
    answer: "Semilunar valves (aortic and pulmonary)"
  },
  {
    question: "An allosteric inhibitor of an enzyme binds to a site other than the active site, causing a conformational change that:",
    options: [
      "Permanently destroys the primary amino acid sequence",
      "Increases substrate affinity for the active site",
      "Competes directly with substrate for the active site",
      "Reduces the catalytic effectiveness or affinity of the active site"
    ],
    answer: "Reduces the catalytic effectiveness or affinity of the active site"
  },
  {
    question: "The shift in the oxygen-hemoglobin dissociation curve to the right in response to increased carbon dioxide concentration and lower pH is known as the:",
    options: ["Haldane effect", "Bohr effect", "Starling's law", "Countercurrent mechanism"],
    answer: "Bohr effect"
  },
  {
    question: "The wings of a bird and the wings of an insect are classic examples of:",
    options: [
      "Analogous structures arising from convergent evolution",
      "Homologous structures arising from divergent evolution",
      "Vestigial structures with lost ancestral functions",
      "Atavistic mutations"
    ],
    answer: "Analogous structures arising from convergent evolution"
  },
  {
    question: "The physical sites of crossing over where nonsister chromatids exchange genetic segments during prophase I of meiosis are called:",
    options: ["Centromeres", "Kinetochores", "Chiasmata", "Telomeres"],
    answer: "Chiasmata"
  },
  {
    question: "Kranz anatomy, characterized by a distinctive bundle sheath surrounded by a ring of mesophyll cells, is a structural adaptation found in:",
    options: ["C3 plants", "Bryophytes", "CAM plants", "C4 plants"],
    answer: "C4 plants"
  },
  {
    question: "A bacteriophage replication cycle in which viral DNA integrates into the host bacterial chromosome and remains dormant as a prophage is called the:",
    options: ["Lytic cycle", "Lysogenic cycle", "Transformation phase", "Conjugation bridge transfer"],
    answer: "Lysogenic cycle"
  },
  {
    question: "Which major biogeochemical cycle lacks a significant atmospheric gaseous phase in its natural cycle?",
    options: ["Phosphorus cycle", "Nitrogen cycle", "Carbon cycle", "Water cycle"],
    answer: "Phosphorus cycle"
  },
  {
    question: "During skeletal muscle contraction according to the sliding filament theory, the binding of myosin heads to actin requires the direct presence of:",
    options: [
      "Sodium ions and acetylcholine only",
      "Folic acid and iron",
      "Calcium ions (Ca2+) and ATP hydrolysis",
      "Potassium channel activation"
    ],
    answer: "Calcium ions (Ca2+) and ATP hydrolysis"
  },
  {
    question: "Extranuclear (cytoplasmic) inheritance, such as maternal inheritance of mitochondrial DNA defects, demonstrates that genetic traits are passed via:",
    options: [
      "Y-linked chromosomal segregation",
      "Sperm acrosome DNA fragments",
      "Codominant autosomal crossing over",
      "The cytoplasm and organelles of the female gamete (ovum)"
    ],
    answer: "The cytoplasm and organelles of the female gamete (ovum)"
  },
  {
    question: "In negative feedback regulation of the thyroid axis, an excess level of circulating thyroxine (T4) acts to directly suppress the secretion of:",
    options: [
      "Insulin and glucagon",
      "Thyroid-stimulating hormone (TSH) and thyrotropin-releasing hormone (TRH)",
      "Antidiuretic hormone (ADH)",
      "Adrenaline and cortisol"
    ],
    answer: "Thyroid-stimulating hormone (TSH) and thyrotropin-releasing hormone (TRH)"
  },
  {
    question: "Which of the following processes represents a major homeostatic response of the mammalian body to a severe drop in environmental temperature?",
    options: [
      "Vasodilation of subcutaneous arterioles",
      "Increased sweat production from sudoriferous glands",
      "Vasoconstriction of superficial blood vessels",
      "Decreased metabolic rate to conserve glucose reserves"
    ],
    answer: "Vasoconstriction of superficial blood vessels"
  }, {
    question: "Which of the following processes occurs during the reductive phase of the Calvin cycle in photosynthesis?",
    options: [
      "Fixation of carbon dioxide by RuBP",
      "Conversion of 3-phosphoglycerate (PGA) into glyceraldehyde-3-phosphate (G3P) using ATP and NADPH",
      "Regeneration of ribulose 1,5-bisphosphate",
      "Splitting of water molecules into oxygen and protons"
    ],
    answer: "Conversion of 3-phosphoglycerate (PGA) into glyceraldehyde-3-phosphate (G3P) using ATP and NADPH"
  },
  {
    question: "During mammalian embryogenesis, the structural layer that gives rise to the central nervous system and the epidermis of the skin is the:",
    options: ["Endoderm", "Mesoderm", "Ectoderm", "Trophoblast"],
    answer: "Ectoderm"
  },
  {
    question: "In the human ABO blood group system, a person with blood group AB expresses both A and B antigens on their red blood cells. This genetic phenomenon is known as:",
    options: ["Incomplete dominance", "Codominance", "Polygenic inheritance", "Pleiotropy"],
    answer: "Codominance"
  },
  {
    question: "Which structural region of the mammalian skeleton is characterized by the presence of a prominent neural spine and vertebrate features specialized for articulation with the ribs?",
    options: ["Cervical vertebrae", "Thoracic vertebrae", "Lumbar vertebrae", "Sacral vertebrae"],
    answer: "Thoracic vertebrae"
  },
  {
    question: "An eagle preys upon a snake that feeds on grasshoppers, which in turn consume green grass. What is the trophic level occupied by the eagle in this food chain?",
    options: ["Primary consumer", "Secondary consumer", "Tertiary consumer", "Quaternary consumer"],
    answer: "Quaternary consumer"
  },
  {
    question: "Which hormone is secreted by the corpus luteum in the mammalian ovary to maintain the vascular thickness of the uterine endometrium for blastocyst implantation?",
    options: ["Follicle-stimulating hormone", "Luteinizing hormone", "Progesterone", "Estrogen"],
    answer: "Progesterone"
  },
  {
    question: "In plants, the selective movement of water and mineral salts across the root endodermis is strictly regulated by a waterproof band of suberin known as the:",
    options: ["Plasmodesmata", "Casparian strip", "Pericycle", "Pith"],
    answer: "Casparian strip"
  },
  {
    question: "An organism that breaks down dead organic material externally by secreting hydrolytic enzymes and absorbing the digested soluble products is classified as a:",
    options: ["Parasite", "Saprotroph", "Holozoic organism", "Commensal"],
    answer: "Saprotroph"
  },
  {
    question: "During transcription, the specific region of DNA where RNA polymerase binds to initiate the synthesis of an RNA molecule is called the:",
    options: ["Operator", "Promoter", "Intron", "Exon"],
    answer: "Promoter"
  },
  {
    question: "The condition in which a plant cell shrinks away from its cell wall due to the net outward movement of water when placed in a hypertonic solution is termed:",
    options: ["Turgidity", "Hemolysis", "Plasmolysis", "Deplasmolysis"],
    answer: "Plasmolysis"
  },
  {
    question: "Which component of the mammalian inner ear is specifically responsible for translating mechanical fluid vibrations into nerve impulses for hearing?",
    options: ["Semicircular canals", "Organ of Corti", "Tympanic membrane", "Eustachian tube"],
    answer: "Organ of Corti"
  },
  {
    question: "A plant adaptation characterized by heavily reduced leaves modified into spines, sunken stomata, and a thick waxy cuticle is typical of a:",
    options: ["Hydrophyte", "Mesophyte", "Xerophyte", "Halophyte"],
    answer: "Xerophyte"
  },
  {
    question: "In the mammalian respiratory system, the structural mechanism that prevents the alveoli from completely collapsing during deep exhalation is the presence of:",
    options: ["Cartilaginous rings", "Pleural fluid", "Pulmonary surfactant", "Intercostal muscles"],
    answer: "Pulmonary surfactant"
  },
  {
    question: "If a DNA molecule contains 30% Adenine bases, what is the expected percentage of Guanine bases in the same DNA molecule according to Chargaff's rules?",
    options: ["20%", "30%", "40%", "70%"],
    answer: "20%"
  },
  {
    question: "Which type of simple epithelium consists of a single layer of flattened, tile-like cells specialized for rapid diffusion and filtration, such as in the linings of blood capillaries?",
    options: ["Cuboidal epithelium", "Squamous epithelium", "Columnar epithelium", "Ciliated epithelium"],
    answer: "Squamous epithelium"
  },
  {
    question: "The primary excretory product of terrestrial insects, birds, and reptiles, which requires very little water for elimination to conserve body moisture, is:",
    options: ["Ammonia", "Urea", "Uric acid", "Amino acids"],
    answer: "Uric acid"
  },
  {
    question: "Which evolutionary principle explains why the streamlined body shapes of sharks (fish) and dolphins (mammals) look similar despite their widely different ancestral lineages?",
    options: ["Divergent evolution", "Convergent evolution", "Adaptive radiation", "Artificial selection"],
    answer: "Convergent evolution"
  },
  {
    question: "The regulatory process by which an increase in the end-product of a metabolic pathway inhibits the first enzyme in that pathway to prevent overproduction is called:",
    options: ["Competitive activation", "Allosteric induction", "Feedback inhibition", "Substrate activation"],
    answer: "Feedback inhibition"
  },
  {
    question: "In human genetics, a father who has a red-green color blindness trait will pass the mutant allele on the X-chromosome to:",
    options: ["All of his sons", "All of his daughters", "Half of his sons", "None of his children"],
    answer: "All of his daughters"
  },
  {
    question: "Which of the following processes requires the expenditure of metabolic energy (ATP) to move molecules against their concentration gradient across a cell membrane?",
    options: ["Simple diffusion", "Facilitated diffusion", "Osmosis", "Active transport"],
    answer: "Active transport"
  },
  {
    question: "During which specific phase of mitosis do sister chromatids separate at their centromeres and move toward opposite poles of the spindle fiber apparatus?",
    options: ["Prophase", "Metaphase", "Anaphase", "Telophase"],
    answer: "Anaphase"
  },
  {
    question: "The structural adaptation that allows water molecules to form a continuous, unbroken column moving up the narrow xylem vessels of tall trees is governed by:",
    options: [
      "Cohesion and adhesion forces",
      "Guttation and atmospheric pressure",
      "Active pumping by parenchyma cells",
      "Phloem translocation pressure"
    ],
    answer: "Cohesion and adhesion forces"
  },
  {
    question: "Which of the following plant pigments functions as the primary photoreceptor for controlling photoperiodic responses like flowering and seed germination?",
    options: ["Chlorophyll b", "Carotenoid", "Phytochrome", "Anthocyanin"],
    answer: "Phytochrome"
  },
  {
    question: "The symbiotic relationship between a fungus and the roots of a higher plant, where the fungus assists in mineral absorption and the plant provides carbohydrates, is called:",
    options: ["Lichen", "Mycorrhiza", "Parasitism", "Commensalism"],
    answer: "Mycorrhiza"
  },
  {
    question: "Which organelle contains digestive hydrolytic enzymes responsible for autophagy, breakdown of cellular debris, and programmed cell death (apoptosis)?",
    options: ["Lysosome", "Ribosome", "Centrosome", "Peroxisome"],
    answer: "Lysosome"
  }, {
    question: "During which phase of the cardiac cycle do the atrioventricular (AV) valves snap shut, producing the first ('lub') heart sound?",
    options: [
      "Atrial systole",
      "Isovolumetric ventricular contraction",
      "Isovolumetric ventricular relaxation",
      "Ventricular diastole"
    ],
    answer: "Isovolumetric ventricular contraction"
  },
  {
    question: "The structural component of the human eye that contains the highest density of cone cells and serves as the area of sharpest visual acuity is the:",
    options: ["Optic disc", "Fovea centralis", "Ciliary body", "Choroid layer"],
    answer: "Fovea centralis"
  },
  {
    question: "Which of the following elements is a structural constituent of the porphyrin ring in a chlorophyll molecule?",
    options: ["Iron", "Magnesium", "Manganese", "Phosphorus"],
    answer: "Magnesium"
  },
  {
    question: "The genetic cross between an organism of an unknown dominant phenotype and a homozygous recessive individual to determine the unknown genotype is a:",
    options: ["Monohybrid cross", "Dihybrid cross", "Test cross", "Back cross"],
    answer: "Test cross"
  },
  {
    question: "Which pattern of distribution is typically observed in a plant population where individuals compete intensely for limited soil nutrients or water in an arid environment?",
    options: ["Random distribution", "Clumped distribution", "Uniform distribution", "Stratified distribution"],
    answer: "Uniform distribution"
  },
  {
    question: "The sensory receptors located in skeletal muscles, tendons, and joints that detect changes in muscle tension and body position are called:",
    options: ["Photoreceptors", "Baroreceptors", "Proprioceptors", "Chemoreceptors"],
    answer: "Proprioceptors"
  },
  {
    question: "During anaerobic respiration in human skeletal muscle cells during strenuous exercise, pyruvate is reduced to accumulate:",
    options: ["Ethanol and carbon dioxide", "Lactic acid", "Citric acid", "Acetyl Coenzyme A"],
    answer: "Lactic acid"
  },
  {
    question: "The mechanism by which water droplets are exuded from the hydathodes at the margins of leaves due to high root pressure and low transpiration is known as:",
    options: ["Transpiration", "Evaporation", "Guttation", "Imbibition"],
    answer: "Guttation"
  },
  {
    question: "Which of the following structural modifications is an adaptation found in the ileum of mammals to maximize the surface area for nutrient absorption?",
    options: ["Stomata", "Villi and microvilli", "Alveoli", "Malpighian tubules"],
    answer: "Villi and microvilli"
  },
  {
    question: "In classical Mendelian genetics, a cross between two individuals heterozygous for a single trait (Aa x Aa) yields a genotypic ratio of:",
    options: ["3:1", "9:3:3:1", "1:2:1", "1:1"],
    answer: "1:2:1"
  },
  {
    question: "The type of chemical bond that links consecutive nucleotides together along the sugar-phosphate backbone of a single DNA strand is a:",
    options: ["Hydrogen bond", "Phosphodiester bond", "Peptide bond", "Ionic bond"],
    answer: "Phosphodiester bond"
  },
  {
    question: "Which of the following terms defines the role, structural space, and behavioral relationships of a species within its dynamic ecological community?",
    options: ["Habitat", "Ecosystem", "Ecological niche", "Biotope"],
    answer: "Ecological niche"
  },
  {
    question: "The specialized tissue in woody dicotyledonous stems responsible for secondary growth, which leads to an increase in the girth of the plant, is the:",
    options: ["Apical meristem", "Vascular cambium", "Endodermis", "Pericycle"],
    answer: "Vascular cambium"
  },
  {
    question: "Which of the following endocrine glands secretes antidiuretic hormone (ADH) to regulate water reabsorption in the kidney tubules?",
    options: ["Anterior pituitary gland", "Posterior pituitary gland", "Adrenal cortex", "Thyroid gland"],
    answer: "Posterior pituitary gland"
  },
  {
    question: "The respiratory organ utilized for gaseous exchange by adult terrestrial spiders and scorpions is the:",
    options: ["Tracheals", "Gills", "Book lungs", "Skin"],
    answer: "Book lungs"
  },
  {
    question: "Which structural feature prevents food from accidentally entering the glottis and trachea during the process of swallowing in mammals?",
    options: ["Soft palate", "Epiglottis", "Larynx", "Pharynx"],
    answer: "Epiglottis"
  },
  {
    question: "The evolutionary theory which proposes that structural characteristics acquired by an organism during its lifetime through use or disuse can be passed to its offspring was championed by:",
    options: ["Charles Darwin", "Gregor Mendel", "Jean-Baptiste Lamarck", "Alfred Wallace"],
    answer: "Jean-Baptiste Lamarck"
  },
  {
    question: "Which of the following descriptions matches the structure and function of the smooth endoplasmic reticulum (SER)?",
    options: [
      "Studded with ribosomes; synthesizes proteins",
      "Lacks ribosomes; synthesizes lipids and detoxifies toxins",
      "Double-membraned; produces adenosine triphosphate",
      "Flattened sacs; sorts and packages proteins"
    ],
    answer: "Lacks ribosomes; synthesizes lipids and detoxifies toxins"
  },
  {
    question: "The division of the cytoplasm that follows the nuclear stages of mitosis to produce two distinct daughter cells is termed:",
    options: ["Karyokinesis", "Cytokinesis", "Interkinesis", "Plasmogamy"],
    answer: "Cytokinesis"
  },
  {
    question: "Which of the following elements is a primary nitrogenous waste product excreted by freshwater bony fish due to its high toxicity and solubility?",
    options: ["Urea", "Uric acid", "Ammonia", "Trimethylamine oxide"],
    answer: "Ammonia"
  },
  {
    question: "The plant growth response in which tendrils twin around a physical support upon making physical contact is known as:",
    options: ["Thigmotropism", "Chemotropism", "Hydrotropism", "Geotropism"],
    answer: "Thigmotropism"
  },
  {
    question: "During protein synthesis, the specific three-base sequence found on a tRNA molecule that pairs complementarily with a codon on the mRNA strand is the:",
    options: ["Cistron", "Anticodon", "Intron", "Exon"],
    answer: "Anticodon"
  },
  {
    question: "Which component of human blood lacks a nucleus at maturity and is structurally packed with hemoglobin for oxygen transport?",
    options: ["Neutrophil", "Eritrocyte (Red blood cell)", "Lymphocyte", "Blood platelet"],
    answer: "Eritrocyte (Red blood cell)"
  },
  {
    question: "The ecological zone located at the mouth of a river where freshwater mixes with saltwater from the sea, creating a highly productive ecosystem, is a/an:",
    options: ["Abyssal zone", "Estuary", "Benthic zone", "Coral reef"],
    answer: "Estuary"
  },
  {
    question: "Which enzyme is responsible for unzipping the double helix of DNA by breaking hydrogen bonds during the initiation phase of DNA replication?",
    options: ["DNA ligase", "DNA helicase", "RNA primase", "Topoisomerase"],
    answer: "DNA helicase"
  }
],  "Agricultural Science": [ {
    question: "The chemical soil reaction whereby positive ions held on the surface of soil colloids are replaced by other positive ions in the soil solution is known as:",
    options: [
      "A. Anion synthesis",
      "B. Cation exchange capacity",
      "C. Osmotic immobilization",
      "D. Carbonization"
    ],
    answer: "B. Cation exchange capacity"
  },
  {
    question: "Which of the following farm survey instruments is specifically designed for measuring angles, taking bearings, and aligning perpendicular lines in field layout configurations?",
    options: [
      "A. Gunter's chain",
      "B. Prismatic compass",
      "C. Abney level",
      "D. Ranging pole"
    ],
    answer: "B. Prismatic compass"
  },
  {
    question: "A farm enterprise budget shows that total variable costs are ₦150,000 and total fixed costs are ₦50,000. If the total revenue generated is ₦180,000, what is the short-run gross margin?",
    options: [
      "A. ₦30,000",
      "B. ₦130,000",
      "C. -₦20,000",
      "D. ₦20,000"
    ],
    answer: "A. ₦30,000"
  },
  {
    question: "During tractor operation, the structural component responsible for transmitting power from the engine to the rear axle wheels while allowing them to turn at different speeds when cornering is the:",
    options: [
      "A. Power take-off shaft",
      "B. Differential gear set",
      "C. Gearbox transmission",
      "D. Hydraulic lift system"
    ],
    answer: "B. Differential gear set"
  },
  {
    question: "The legal process of land administration where individual rights to a parcel of land are formally verified, registered, and issued a government certificate is called land:",
    options: [
      "A. Settlement",
      "B. Tenure reform",
      "C. Alienation",
      "D. Titling"
    ],
    answer: "D. Titling"
  },
  {
    question: "Which of the following modern crop storage structures provides the most effective control against insect attacks by allowing complete airtight hermetic sealing?",
    options: [
      "A. Mud granary",
      "B. Metal silo",
      "C. Crib",
      "D. Rhumbu rhumbu"
    ],
    answer: "B. Metal silo"
  },
  {
    question: "A devastating bacterial disease of cassava that is characterized by angular leaf spots, blight, wilting, and gum exudation on young stems is:",
    options: [
      "A. Cassava mosaic disease",
      "B. Cassava bacterial blight",
      "C. Cassava anthracnose disease",
      "D. Cassava brown streak disease"
    ],
    answer: "B. Cassava bacterial blight"
  },
  {
    question: "In standard livestock management, the mechanical procedure of checking the structural health of an animal by carefully listening to internal sounds using a stethoscope is termed:",
    options: [
      "A. Palpation",
      "B. Percussion",
      "C. Auscultation",
      "D. Biopsy"
    ],
    answer: "C. Auscultation"
  },
  {
    question: "Which class of soil moisture is bound tightly to the surfaces of soil particles by strong electrical forces and cannot be absorbed by the roots of agricultural crops?",
    options: [
      "A. Capillary water",
      "B. Gravitational water",
      "C. Hygroscopic water",
      "D. Free water"
    ],
    answer: "C. Hygroscopic water"
  },
  {
    question: "The micro-nutrient whose severe deficiency in citrus crops causes a condition known as 'mottle leaf' or 'little leaf' due to its role in hormone activation is:",
    options: [
      "A. Boron",
      "B. Zinc",
      "C. Copper",
      "D. Molybdenum"
    ],
    answer: "B. Zinc"
  },
  {
    question: "The reproductive abnormality in twin calves where a female calf born twin to a male calf is sterile due to the effect of male hormones in the womb is called a:",
    options: ["A. Cryptorchid", "B. Hermaphrodite", "C. Freemartin", "D. Freemason"],
    answer: "C. Freemartin"
  },
  {
    question: "Which of the following micro-organisms is the biological causal agent of the destructive Black Pod disease of Cocoa in West African plantations?",
    options: [
      "A. *Phytophthora palmivora*",
      "B. *Puccinia polysora*",
      "C. *Fusarium oxysporum*",
      "D. *Cercospora* species"
    ],
    answer: "A. *Phytophthora palmivora*"
  },
  {
    question: "The technical procedure of transforming heavily waterlogged, saline coastal soils into fertile agricultural land by flushing out salts and lowering the water table is called:",
    options: [
      "A. Land terracing",
      "B. Soil mulching",
      "C. Land reclamation",
      "D. Soil aeration"
    ],
    answer: "C. Land reclamation"
  },
  {
    question: "In pasture management, a highly nutritious leguminous forage crop widely grown in West Africa to improve soil nitrogen levels and provide rich protein grazing is:",
    options: [
      "A. *Panicum maximum* (Guinea grass)",
      "B. *Pennisetum purpureum* (Elephant grass)",
      "C. *Centrosema pubescens*",
      "D. *Cynodon dactylon* (Bermuda grass)"
    ],
    answer: "C. *Centrosema pubescens*"
  },
  {
    question: "Which part of the avian (poultry) digestive tract performs mechanical grinding of coarse grains using swallowed pebbles or grit?",
    options: ["A. Crop", "B. Proventriculus", "C. Gizzard", "D. Caeca"],
    answer: "C. Gizzard"
  },
  {
    question: "The economic parameter that indicates the ease with which a farming asset can be converted into cash to meet immediate short-term financial obligations is:",
    options: ["A. Solvency", "B. Profitability", "C. Liquidity", "D. Net worth"],
    answer: "C. Liquidity"
  },
  {
    question: "Which of the following structural parameters describes the type of matching layout where forest resources are combined with fish farming inside the same environmental space?",
    options: [
      "A. Agrosilviculture",
      "B. Silvopastoral system",
      "C. Apiculture system",
      "D. Silvofishery system"
    ],
    answer: "D. Silvofishery system"
  },
  {
    question: "The highly fatal viral disease of ruminants like sheep and goats that is characterized by high fever, nasal discharge, and necrotic sores in the mouth is:",
    options: [
      "A. Anthrax",
      "B. Rinderpest",
      "C. Peste des Petits Ruminants (PPR)",
      "D. Foot and mouth disease"
    ],
    answer: "C. Peste des Petits Ruminants (PPR)"
  },
  {
    question: "Which type of agricultural cooperative society specializes in pulling resources to secure inputs like fertilizers and seeds in bulk for redistribution to members at subsidized prices?",
    options: [
      "A. Credit cooperative",
      "B. Marketing cooperative",
      "C. Supply cooperative",
      "D. Production cooperative"
    ],
    answer: "C. Supply cooperative"
  },
  {
    question: "The field operation of removing lower branch shoots from growing forest trees to ensure the development of straight, knot-free timber trunks is called:",
    options: ["A. Thinning", "B. Pruning", "C. Coppicing", "D. Lopping"],
    answer: "B. Pruning"
  },
  {
    question: "An individual farmer who borrows a lump sum of capital to expand his broiler house must present which financial layout parameter to confirm his ultimate capacity to repay the debt?",
    options: [
      "A. Asset ledger",
      "B. Feasibility study report",
      "C. Delivery note record",
      "D. Inventory record sheet"
    ],
    answer: "B. Feasibility study report"
  },
  {
    question: "The dynamic extension training technique where small groups of selected farmers are brought onto a specific local plot to visually evaluate the final outcome of an improved crop line is:",
    options: [
      "A. Method demonstration",
      "B. Result demonstration",
      "C. Farm broadside talk",
      "D. Agricultural symposium"
    ],
    answer: "B. Result demonstration"
  },
  {
    question: "Which of the following macro-elements is required in large quantities by oil palm and root crops because it regulates stomatal opening and activates starch synthesis enzymes?",
    options: ["A. Nitrogen", "B. Phosphorus", "C. Potassium", "D. Magnesium"],
    answer: "C. Potassium"
  },
  {
    question: "A severe form of soil physical degradation caused by continuous heavy machinery movements, which destroys structural pores and restricts root penetration, is soil:",
    options: ["A. Erosion", "B. Leaching", "C. Compaction", "D. Alkalinization"],
    answer: "C. Compaction"
  },
  {
    question: "The specialized organ of corporate agricultural marketing that acts on behalf of the state government to buy and stabilize producer prices of export crops during price collapses is a:",
    options: [
      "A. Marketing Board",
      "B. Clearing Agent Co.",
      "C. Brokerage Group",
      "D. Commodity Exchange"
    ],
    answer: "A. Marketing Board"
  }, {
    question: "The structural soil degradation process where sodium ions saturate the exchange complex, leading to the dispersion of clay particles and a highly alkaline pH is called:",
    options: [
      "A. Podzolization",
      "B. Solonization (Salinization)",
      "C. Laterization",
      "D. Calcification"
    ],
    answer: "B. Solonization (Salinization)"
  },
  {
    question: "In agricultural machinery maintenance, an engine that produces a thick, blue-white smoke from its exhaust pipe is a clear diagnostic indicator of:",
    options: [
      "A. An over-rich fuel-to-air ratio mixture",
      "B. Engine oil leaking into the combustion chamber",
      "C. Clogged fuel injector nozzles",
      "D. Water contamination in the diesel tank"
    ],
    answer: "B. Engine oil leaking into the combustion chamber"
  }, {
    "question": "Which of the following soil types possesses the highest cation exchange capacity (CEC) and nutrient retention capability due to its large specific surface area?",
    "options": ["Heavy clay soil", "Coarse sandy soil", "Silty loam soil", "Calcareous sandy soil"],
    "answer": "Heavy clay soil"
  },
  {
    "question": "In farm mechanization, which component of the tractor's three-point linkage system is adjusted to control the depth of a mounted moldboard plow?",
    "options": ["Top link", "Lower draft links", "Power take-off shaft", "Drawbar pin"],
    "answer": "Top link"
  },
  {
    "question": "A farmer intends to clear a virgin rainforest for commercial oil palm cultivation. Which method of land clearing is most appropriate to preserve the topsoil structure and organic matter?",
    "options": ["Manual clearing using cutlasses and axes", "Bulldozing with a heavy mechanical crawler", "Complete burning after standard slashing", "Chemical desiccation using systemic herbicides"],
    "answer": "Manual clearing using cutlasses and axes"
  },
  {
    "question": "Which of the following farm surveying instruments is used primarily for measuring horizontal angles, determining field bearings, and taking structural alignments?",
    "options": ["Prismatic compass", "Gunter's chain", "Measuring tape", "Ranging poles"],
    "answer": "Prismatic compass"
  },
  {
    "question": "A soil sample weighing 200g was heated to a constant weight of 160g in an oven at 105°C. Calculate the percentage moisture content of the soil sample.",
    "options": ["20%", "25%", "40%", "80%"],
    "answer": "20%"
  },
  {
    "question": "The structural rock type formed from the cooling, solidification, and crystallization of molten magma within the Earth's crust is classified as:",
    "options": ["Igneous rock", "Sedimentary rock", "Metamorphic rock", "Calcareous rock"],
    "answer": "Igneous rock"
  },
  {
    "question": "Which of the following plant nutrients is highly immobile in the soil profile and is critical for early root development, structural energy transfer, and seed formation?",
    "options": ["Phosphorus", "Nitrogen", "Potassium", "Sulfur"],
    "answer": "Phosphorus"
  },
  {
    "question": "During the structural management of a drainage system, the primary function of a subsurface tile drainage network is to:",
    "options": ["Lower the water table level below the crop root zone", "Increase the rate of surface runoff during heavy storms", "Store irrigation water for use during the dry season", "Prevent wind erosion across flat agricultural landscapes"],
    "answer": "Lower the water table level below the crop root zone"
  },
  {
    "question": "Which type of propagation method involves joining a scion from a desirable variety onto a rooted stock plant to form a single functional plant?",
    "options": ["Grafting", "Layering", "Budding", "Cutting"],
    "answer": "Grafting"
  },
  {
    "question": "In crop protection, the systemic fungal disease known as 'smut' which attacks cereal crop heads is structurally characterized by the replacement of grains with:",
    "options": ["Black powdery spore masses", "White cottony mycelial growths", "Water-soaked necrotic lesions", "Concentric target-board spots"],
    "answer": "Black powdery spore masses"
  },
  {
    "question": "Which of the following pasture grasses is a persistent, drought-resistant perennial widely grown in West Africa and structurally characterized by its creeping stolons?",
    "options": ["Cynodon dactylon (Bermuda grass)", "Pennisetum purpureum (Elephant grass)", "Panicum maximum (Guinea grass)", "Stylosanthes guianensis"],
    "answer": "Cynodon dactylon (Bermuda grass)"
  },
  {
    "question": "The silvicultural practice of deliberately selecting and cutting down specific mature trees in a dense forest canopy to stimulate the growth of younger trees is called:",
    "options": ["Selective exploitation", "Clear cutting", "Taungya system", "Afforestation"],
    "answer": "Selective exploitation"
  },
  {
    "question": "In the avian digestive system, which specialized structural organ is responsible for the chemical secretion of gastric juice, acting as the true stomach?",
    "options": ["Proventriculus", "Gizzard (ventriculus)", "Crop", "Cloaca"],
    "answer": "Proventriculus"
  },
  {
    "question": "Which of the following diseases affecting livestock is caused by a protozoan parasite, transmitted by the tsetse fly vector, and induces severe anemia and emaciation?",
    "options": ["Trypanosomiasis", "Brucellosis", "Aspergillosis", "Heartwater disease"],
    "answer": "Trypanosomiasis"
  },
  {
    "question": "During the structural formulate of a livestock ration, which ingredient is primarily added to supply a high concentration of metabolic energy?",
    "options": ["Maize grain meal", "Groundnut cake meal", "Fish meal", "Bone meal"],
    "answer": "Maize grain meal"
  },
  {
    "question": "In animal breeding, the mating of unrelated animals of the same breed to introduce new alleles and reduce the risk of inbreeding depression is referred to as:",
    "options": ["Outcrossing", "Inbreeding", "Crossbreeding", "Linebreeding"],
    "answer": "Outcrossing"
  },
  {
    "question": "Which of the following operations is executed immediately after harvest to lower the moisture content of grain crops to a safe storage level of approximately 12-14%?",
    "options": ["Drying", "Threshing", "Winnowing", "Milling"],
    "answer": "Drying"
  },
  {
    "question": "The structural agricultural credit system where a farmer obtains micro-loans from institutional sources by presenting a registered land title document as security is called:",
    "options": ["Collateral security", "Supervised agricultural credit", "Subsidized farm loan", "Cooperative savings line"],
    "answer": "Collateral security"
  },
  {
    "question": "In microeconomic agricultural farm records, the document that records all daily cash receipts and cash expenditures incurred by the farm business is the:",
    "options": ["Cash book", "Farm inventory ledger", "Production record book", "Labor diary log"],
    "answer": "Cash book"
  },
  {
    "question": "Which extension teaching method is most effective when introducing a completely new, complex agricultural technique (like artificial insemination) to a community of rural farmers?",
    "options": ["Result demonstration", "Radio broadcast talk", "Distribution of printed leaflets", "Mass farm lecture rally"],
    "answer": "Result demonstration"
  },
  {
    "question": "The market structure where a single dominant buyer controls the purchase of a specific agricultural commodity from numerous competing farmers is defined as a:",
    "options": ["Monopsony", "Monopoly", "Oligopoly", "Perfect competition"],
    "answer": "Monopsony"
  },
  {
    "question": "Which of the following ectoparasites acts as the biological vector for the transmission of Anaplasmosis and Babesiosis (Redwater) in beef cattle herds?",
    "options": ["Boophilus species (Blue tick)", "Glossina species (Tsetse fly)", "Melophagus ovinus (Sheep ked)", "Amblyomma species (Bont tick)"],
    "answer": "Boophilus species (Blue tick)"
  },
  {
    "question": "During the establishment of a modern commercial fish pond, the primary structural function of constructing a core trench along the dike centerline is to:",
    "options": ["Prevent the lateral seepage of water underneath the dike walls", "Act as a drainage channel for draining water during harvest", "Provide a deep refuge zone for fingerlings during hot days", "Anchor the overflow spillway mechanism securely to the floor"],
    "answer": "Prevent the lateral seepage of water underneath the dike walls"
  },
  {
    "question": "The physiological condition in pregnant farm animals where the fetus dies inside the uterus and its soft tissues are reabsorbed, leaving behind a dry, hard mass of bones is called:",
    "options": ["Mummification", "Abortion", "Maceration", "Stillbirth"],
    "answer": "Mummification"
  },
  {
    "question": "Which type of chemical fertilizer contains exactly two primary macronutrient elements chemically combined in a single granule (e.g., Diammonium Phosphate)?",
    "options": ["Mixed binary fertilizer", "Straight nitrogenous fertilizer", "Complete NPK fertilizer", "Microelement trace fertilizer"],
    "answer": "Mixed binary fertilizer"
  },{
    "question": "Which of the following rock weathering processes describes the chemical absorption of water molecules into the crystalline lattice of minerals, transforming iron oxides like hematite into limonite?",
    "options": ["Hydration", "Hydrolysis", "Carbonation", "Oxidation"],
    "answer": "Hydration"
  },
  {
    "question": "A farm business records an initial asset valuation of ₦5,000,000 at the start of the production year and liabilities worth ₦1,200,000. Calculate the net worth (owner's equity) of this agricultural enterprise.",
    "options": ["₦3,800,000", "₦6,200,000", "₦4,166,667", "₦2,400,000"],
    "answer": "₦3,800,000"
  },
  {
    "question": "Which of the following parasitic weeds attaches strictly to the roots of cereal crops like maize and sorghum, robbing them of moisture and causing severe structural stunting?",
    "options": ["Striga hermonthica (Witchweed)", "Cuscuta campestris (Dodder)", "Imperata cylindrica (Spear grass)", "Chromolaena odorata (Siam weed)"],
    "answer": "Striga hermonthica (Witchweed)"
  },
  {
    "question": "In the structural anatomy of the ruminant stomach, which compartment is characterized by a honeycombed internal lining and acts as a specialized filtration zone for sorting dense foreign materials?",
    "options": ["Reticulum", "Rumen", "Omasum", "Abomasum"],
    "answer": "Reticulum"
  },
  {
    "question": "A crop producer applies a top-dressing of 100 kg of a pure fertilizer containing 46% nitrogen to a field. Determine the exact weight of active nitrogen nutrient element applied to the soil profile.",
    "options": ["46 kg", "100 kg", "54 kg", "23 kg"],
    "answer": "46 kg"
  },
  {
    "question": "During the maintenance and calibration of an agricultural knapsack sprayer, which specific component is adjusted or replaced to alter the liquid droplet discharge pattern and volumetric flow rate?",
    "options": ["Nozzle tip", "Pressure regulator valve", "Delivery hose line", "Air chamber pump piston"],
    "answer": "Nozzle tip"
  },
  {
    "question": "Which of the following dynamic land tenure systems describes the absolute individual ownership of land acquired via direct purchase or long-term inheritance, allowing complete freedom of transfer?",
    "options": ["Freehold system", "Leasehold system", "Communal land tenure", "Sharecropping tenancy"],
    "answer": "Freehold system"
  },
  {
    "question": "In structural farm surveying, what is the primary operational cause of cumulative error when measuring field lengths using a standard steel Gunter's chain?",
    "options": ["Sagging or elongation of the chain links due to intense tension and temperature changes", "Misreading the brass tags or tallies attached to the links", "Failing to align the ranging poles properly along the straight sightlines", "Placing the arrows incorrectly at the marking points"],
    "answer": "Sagging or elongation of the chain links due to intense tension and temperature changes"
  },
  {
    "question": "Which silvicultural system involves growing agricultural food crops simultaneously in the same field alongside managed forest trees during the early years of forest establishment?",
    "options": ["Taungya system", "Selective exploitation", "Shelterbelt network", "Shifting cultivation"],
    "answer": "Taungya system"
  },
  {
    "question": "A dangerous viral disease affecting cloven-hoofed farm animals like cattle, sheep, and pigs, characterized by high fever, severe salivation, and vesicular eruptions on the muzzle and feet is:",
    "options": ["Foot and mouth disease", "Rinderpest (Cattle plague)", "Anthrax", "Contagious bovine pleuropneumonia"],
    "answer": "Foot and mouth disease"
  },
  {
    "question": "During the artificial incubation of poultry eggs, what happens to the developing embryos if the internal relative humidity inside the incubator remains excessively high throughout the cycle?",
    "options": ["The air cell fails to expand properly, resulting in sticky, unhatched chicks drowning in excess fluid", "The eggshell structure thins rapidly and collapses prematurely", "The embryos dry out completely and stick to the internal shell membrane", "The incubation period accelerates, causing premature hatching"],
    "answer": "The air cell fails to expand properly, resulting in sticky, unhatched chicks drowning in excess fluid"
  },
  {
    "question": "Which of the following insect pests possesses piercing and sucking mouthparts modified for draining plant sap, acting as the primary biological vector for the transmission of Rosette virus in groundnuts?",
    "options": ["Aphis craccivora (Aphids)", "Zonocerus variegatus (Variegated grasshopper)", "Maruca vitrata (Legume pod borer)", "Dysdercus superstitiosus (Cotton stainer)"],
    "answer": "Aphis craccivora (Aphids)"
  },
  {
    "question": "In the microeconomics of agricultural production, the economic principle which states that as successive units of a variable input are added to a fixed resource, the marginal output eventually drops is the law of:",
    "options": ["Diminishing returns", "Substitution of inputs", "Equi-marginal returns", "Supply and demand forces"],
    "answer": "Diminishing returns"
  },
  {
    "question": "Which of the following architectural layout features is essential when constructing a modern deep-litter poultry house in West Africa to minimize extreme solar heating and optimize structural ventilation?",
    "options": ["Orienting the building along an east-west longitudinal axis", "Constructing thick brick walls without open window meshes", "Placing the roof slope facing directly toward the prevailing winds", "Using corrugated iron sheets without ceiling insulation boards"],
    "answer": "Orienting the building along an east-west longitudinal axis"
  },
  {
    "question": "During the structural maintenance of an earth-fill farm dam, the primary operational function of designing and building a concrete spillway channel is to:",
    "options": ["Safely discharge excess floodwater to prevent the dam crest from overtopping and eroding", "Function as a settling basin for removing suspended silt from incoming water", "Provide an extraction point for gravity-fed overhead sprinkler lines", "Regulate the seasonal migration patterns of native fish species"],
    "answer": "Safely discharge excess floodwater to prevent the dam crest from overtopping and eroding"
  },
  {
    "question": "Which type of chemical weathering occurs when gaseous carbon dioxide dissolves in rainwater to form a weak acid that chemically decomposes calcareous minerals like limestone?",
    "options": ["Carbonation", "Oxidation", "Hydrolysis", "Solution"],
    "answer": "Carbonation"
  },
  {
    "question": "In livestock nutrition, a nutritional disease characterized by weak bone structures and malformed joints in growing calves, caused by a chronic deficiency of phosphorus, calcium, and vitamin D is:",
    "options": ["Rickets", "Osteomalacia", "Milk fever", "Ketosis"],
    "answer": "Rickets"
  },
  {
    "question": "Which of the following field operations describes the mechanical cutting and gathering of green, succulent forage crops to be compressed and preserved under anaerobic conditions inside a silo?",
    "options": ["Silage making", "Hay making", "Zero grazing", "Paddock rotational grazing"],
    "answer": "Silage making"
  },
  {
    "question": "An agricultural extension agent organizes a series of farm field days to display the comparative structural yield differences between a new hybrid maize variety and an old local variety. This teaching method is a:",
    "options": ["Result demonstration", "Method demonstration", "Farm and home visit", "Circular newsletter line"],
    "answer": "Result demonstration"
  },
  {
    "question": "Which market structure describes a scenario where a small number of large corporate firms control the supply and marketing of vital agricultural inputs like chemical fertilizers and tractors?",
    "options": ["Oligopoly", "Monopoly", "Monopsony", "Perfect competition"],
    "answer": "Oligopoly"
  },
  {
    "question": "During the implementation of an integrated pest management (IPM) framework, the practice of altering crop types sequentially in a field across seasons to break the life cycle of soil-borne pests is called:",
    "options": ["Crop rotation", "Mixed cropping", "Taungya farming", "Alley cropping"],
    "answer": "Crop rotation"
  },
  {
    "question": "Which of the following structural soil properties defines the relative proportions of sand, silt, and clay particles present, and cannot be easily modified by standard tillage operations?",
    "options": ["Soil texture", "Soil structure", "Soil porosity", "Soil compaction index"],
    "answer": "Soil texture"
  },
  {
    "question": "In poultry production, the specialized physiological process where an egg is formed and the shell structure is layer-by-layer deposited occurs within which specific sub-section of the oviduct?",
    "options": ["Uterus (Shell gland)", "Isthmus", "Magnum", "Infundibulum"],
    "answer": "Uterus (Shell gland)"
  },
  {
    "question": "Which of the following macro-economic instruments is implemented by a government to artificially reduce the cost of vital production inputs like fertilizers, making them affordable for smallholder farmers?",
    "options": ["Input subsidy", "Price ceiling", "Import tariff", "Production quota"],
    "answer": "Input subsidy"
  },{
    "question": "Which of the following soil micro-organisms is responsible for the symbiotic transformation of atmospheric nitrogen gas into ammonium ions inside the root structures of leguminous crops?",
    "options": ["Rhizobium species", "Nitrosomonas species", "Nitrobacter species", "Azotobacter species"],
    "answer": "Rhizobium species"
  },
  {
    "question": "A farm asset was purchased for ₦800,000 and is estimated to have a scrap value of ₦80,000 after a useful lifespan of 8 years. Using the straight-line method, calculate the annual depreciation value.",
    "options": ["₦90,000", "₦100,000", "₦110,000", "₦72,000"],
    "answer": "₦90,000"
  },
  {
    "question": "Which of the following operational parameters is the primary structural reason for implementing a primary tillage operation using a disc plow rather than a moldboard plow in tropical environments?",
    "options": ["The ability to roll over subterranean obstructions like roots and hard rocks without breaking", "The absolute precision in achieving total structural inversion of clean topsoil layers", "The complete elimination of all weed seeds within the macro-porous profile", "The lower mechanical draft force requirements per unit width of operational frame"],
    "answer": "The ability to roll over subterranean obstructions like roots and hard rocks without breaking"
  },
  {
    "question": "In farm animal management, the metabolic disorder known as 'milk fever' or parturient paresis commonly occurs in high-producing dairy cows shortly after calving due to a acute drop in systemic:",
    "options": ["Calcium", "Magnesium", "Glucose", "Phosphorus"],
    "answer": "Calcium"
  },
  {
    "question": "A livestock manager intends to formulate a balanced feed mix. If the marginal cost of adding an extra unit of fish meal exceeds the marginal revenue generated by the extra liveweight gain, the manager should:",
    "options": ["Reduce the proportion of fish meal in the ration", "Increase the total volume of daily feed distribution", "Maintain the exact proportion to preserve feed quality", "Substitute maize meal completely with groundnut cake meal"],
    "answer": "Reduce the proportion of fish meal in the ration"
  },
  {
    "question": "Which of the following field survey techniques is implemented to verify the accuracy of a structural layout by checking that the diagonals of a rectangular field plot match perfectly?",
    "options": ["3-4-5 rule check", "Intersection plotting technique", "Ranging sightline alignment", "Offset leveling profile"],
    "answer": "3-4-5 rule check"
  },
  {
    "question": "The dynamic agricultural system where trees, arable crops, and livestock are deliberately managed simultaneously on the same spatial land unit to optimize ecological interactions is defined as:",
    "options": ["Agrosilvopastoral system", "Alley cropping framework", "Taungya forestry matrix", "Ley farming sequence"],
    "answer": "Agrosilvopastoral system"
  },
  {
    "question": "Which of the following macro-economic variables explains a sudden outward shift in the market demand curve for a premium agricultural product like fresh beef?",
    "options": ["An increase in the disposable income levels of consumer households", "A government decision to offer structural production subsidies to cattle ranchers", "An exceptional structural yield season due to favorable weather parameters", "An increase in the retail price of veterinary pharmaceutical inputs"],
    "answer": "An increase in the disposable income levels of consumer households"
  },
  {
    "question": "During the maintenance of farm machinery, 'knocking' or premature detonation inside the cylinder profile of a spark-ignition internal combustion tractor engine is primarily prevented by using a fuel with a:",
    "options": ["High octane rating", "High cetane rating", "Low volatility index", "High viscosity coefficient"],
    "answer": "High octane rating"
  },
  {
    "question": "Which of the following bacterial diseases affects cattle and sheep, is highly zoonotic to humans, and is characterized by the sudden discharge of tarry, non-clotting blood from all natural body orifices post-mortem?",
    "options": ["Anthrax", "Brucellosis", "Tuberculosis", "Blackquarter"],
    "answer": "Anthrax"
  },
  {
    "question": "A soil profile demonstrates a structural condition where the pore spaces are completely occupied by water molecules, forcing out all soil air. This soil status is described as being at its:",
    "options": ["Saturation capacity", "Field capacity", "Permanent wilting point", "Hygroscopic coefficient point"],
    "answer": "Saturation capacity"
  },
  {
    "question": "Which of the following microelement nutrients acts as an essential catalyst for nitrogen fixation processes in leguminous plants, even though it is required in extremely minuscule quantities?",
    "options": ["Molybdenum", "Boron", "Zinc", "Copper"],
    "answer": "Molybdenum"
  },
  {
    "question": "In aquaculture engineering, which specific component is constructed at the lowest point of a modern fish pond floor layout to guarantee absolute drainage of water and facilitate harvesting operations?",
    "options": ["Monk drainage structure", "Core trench barrier", "Spillway overflow channel", "Dike perimeter crest"],
    "answer": "Monk drainage structure"
  },
  {
    "question": "During the physiological process of lactation in dairy cows, which endocrine hormone is responsible for triggering the physical milk let-down reflex in response to sensory teat stimulation?",
    "options": ["Oxytocin", "Prolactin", "Progesterone", "Estrogen"],
    "answer": "Oxytocin"
  },
  {
    "question": "Which of the following statements explains why a farmer would choose to apply a systemic herbicide rather than a contact herbicide to eradicate deep-rooted perennial weeds like spear grass?",
    "options": ["Systemic herbicides translocate through the vascular system to kill the underground rhizomes", "Systemic herbicides act instantaneously within minutes on the targeted leaf surface area", "Systemic herbicides require zero moisture absorption within the soil matrix to become active", "Systemic herbicides possess zero residual toxicity risks to subsequent rotational crops"],
    "answer": "Systemic herbicides translocate through the vascular system to kill the underground rhizomes"
  },
  {
    "question": "An agricultural cooperative enterprise intends to evaluate its short-term capability to clear immediate financial liabilities using its cash reserves and near-cash assets. Which financial metric should be computed?",
    "options": ["Acid-test ratio (Quick ratio)", "Debt-to-equity ratio", "Return on capital investment", "Net profit margin coefficient"],
    "answer": "Acid-test ratio (Quick ratio)"
  },
  {
    "question": "Which type of physical soil erosion is characterized by the carving out of deep, wide channels or chasms across agricultural land due to concentrated, high-velocity surface water runoff?",
    "options": ["Gully erosion", "Rill erosion", "Sheet erosion", "Splash erosion"],
    "answer": "Gully erosion"
  },
  {
    "question": "In the structural anatomy of the avian reproductive tract, where exactly does the fertilization of the ovum by a spermatozoon take place prior to the sequential deposition of albumen and shell layers?",
    "options": ["Infundibulum", "Magnum", "Isthmus", "Uterus"],
    "answer": "Infundibulum"
  },
  {
    "question": "Which of the following insect orders includes serious storage pests like the rice weevil (Sitophilus oryzae), which are structurally characterized by hardened forewings called elytra?",
    "options": ["Coleoptera", "Lepidoptera", "Orthoptera", "Hemiptera"],
    "answer": "Coleoptera"
  },
  {
    "question": "During the execution of a farm management program, a document that delineates a comprehensive estimate of expected production inputs, outputs, operational costs, and revenues for a single enterprise is a:",
    "options": ["Enterprise budget", "Whole-farm balance sheet", "Cash flow statement log", "Partial linear budget matrix"],
    "answer": "Enterprise budget"
  },
  {
    "question": "Which type of plant propagation method involves bending a low-hanging branch of a mature woody plant down into the soil matrix to stimulate adventitious root formation while still attached to the parent plant?",
    "options": ["Layering", "Budding", "Grafting", "Cuttings"],
    "answer": "Layering"
  },
  {
    "question": "In the commercial cultivation of cocoa (Theobroma cacao), the structural plant diseases known as 'swollen shoot' which induces nodal swellings and canopy dieback is biologically caused by a:",
    "options": ["Virus", "Fungus", "Bacterium", "Nematode"],
    "answer": "Virus"
  },
  {
    "question": "Which of the following pasture legumes is an erect, deep-rooted perennial widely integrated into West African pastures due to its excellent nitrogen-fixing capacity and structural palatability?",
    "options": ["Centrosema pubescens", "Stylosanthes hamata", "Pueraria phaseoloides", "Calopogonium muconoides"],
    "answer": "Stylosanthes hamata"
  },
  {
    "question": "An extension agent utilizes an interactive educational method where a small group of specialized local farmers are guided through a hands-on procedure to master the assembly and calibration of a calibration matrix. This method is a:",
    "options": ["Method demonstration", "Result demonstration", "Mass media workshop", "General farm lecture cruise"],
    "answer": "Method demonstration"
  }, {
    "question": "Which of the following clay mineral types possesses a 2:1 expanding lattice structure that causes massive swelling when wet and severe cracking during dry periods, as seen in Vertisols?",
    "options": ["Montmorillonite", "Kaolinite", "Illite", "Gibbsite"],
    "answer": "Montmorillonite"
  },
  {
    "question": "An agricultural enterprise balance sheet shows total assets valued at ₦12,500,000 and owner's equity worth ₦7,500,000. Calculate the total value of current and long-term liabilities for this farm business.",
    "options": ["₦5,000,000", "₦20,000,000", "₦1.66,667", "₦9,375,000"],
    "answer": "₦5,000,000"
  },
  {
    "question": "Which of the following field survey operations involves taking steps to establish perpendicular lines from a baseline using a specialized structural optical square or cross-staff?",
    "options": ["Setting out offsets", "Ranging straight lines", "Chaining slopes", "Levelling contours"],
    "answer": "Setting out offsets"
  },
  {
    "question": "In farm livestock housing, an internal architectural failure characterized by poor ventilation and high humidity in a cattle pen directly accelerates the spread of which respiratory disease?",
    "options": ["Tuberculosis", "Brucellosis", "Anthrax", "Aspergillosis"],
    "answer": "Tuberculosis"
  },
  {
    "question": "A poultry farmer observes that several 3-week-old broiler chicks are showing nervous symptoms, structural paralysis of the legs, and curled-toe paralysis. This condition is caused by a dietary deficiency in:",
    "options": ["Riboflavin (Vitamin B2)", "Thiamine (Vitamin B1)", "Ascorbic acid (Vitamin C)", "Tocopherol (Vitamin E)"],
    "answer": "Riboflavin (Vitamin B2)"
  },
  {
    "question": "Which of the following agricultural drainage networks is most suitable for removing excess surface stagnant water from flat clayey terrains during intense rainstorms?",
    "options": ["Open ditch drainage system", "Subsurface tile drainage pipes", "Mole drainage channels", "French mattress blind drains"],
    "answer": "Open ditch drainage system"
  },
  {
    "question": "In the microeconomics of agricultural resource management, two inputs are said to be perfect substitutes in production when the marginal rate of technical substitution (MRTS) between them is:",
    "options": ["Constant", "Decreasing", "Increasing", "Zero"],
    "answer": "Constant"
  },
  {
    "question": "Which silvicultural technique involves cutting a mature forest tree trunk close to the ground level to deliberately stimulate the growth of new vegetative shoots from the remaining stump?",
    "options": ["Coppicing", "Pollarding", "Thinning", "Pruning"],
    "answer": "Coppicing"
  },
  {
    "question": "The structural mechanical efficiency of a tractor's disk harrow is heavily dependent on adjusting which parameter to optimize soil inversion and trash cutting performance?",
    "options": ["Gang angle", "Tilt angle", "Drawbar height", "Wheel ballast weight"],
    "answer": "Gang angle"
  },
  {
    "question": "Which of the following structural soil properties describes the specific spatial grouping or arrangement of individual sand, silt, and clay particles into secondary units called peds?",
    "options": ["Soil structure", "Soil texture", "Soil density", "Soil consistency"],
    "answer": "Soil structure"
  },
  {
    "question": "During the management of permanent pastures, the serious agronomic issue where animals selectively overgraze highly palatable grass species, allowing unpalatable weeds to dominate is called:",
    "options": ["Overgrazing and pasture degradation", "Rotational layout imbalance", "Zero-grazing displacement", "Stocking velocity failure"],
    "answer": "Overgrazing and pasture degradation"
  },
  {
    "question": "Which of the following livestock breeding programs involves crossing an inferior or unimproved female animal repeatedly with purebred males of a superior breed across generations to upgrade the herd?",
    "options": ["Grading up", "Linebreeding", "Inbreeding", "Outcrossing"],
    "answer": "Grading up"
  },
  {
    "question": "In structural farm storage engineering, the primary operational reason for constructing a modern grain silo with internal aeration fans and temperature probes is to prevent the formation of:",
    "options": ["Hotspots due to localized insect activity and high moisture respiration", "Structural fractures along the welded reinforced steel plates", "Complete chemical discoloration of the grain endosperm matrices", "Anaerobic fermentation pathways that produce ethanol vapours"],
    "answer": "Hotspots due to localized insect activity and high moisture respiration"
  },
  {
    "question": "Which of the following macro-economic policies is implemented by a marketing board to guarantee minimum price stability for smallholder farmers, shielding them from volatile price collapses?",
    "options": ["Guaranteed minimum price (Price floor)", "Maximum retail price ceiling", "Input tariff allocation", "Export quota restriction"],
    "answer": "Guaranteed minimum price (Price floor)"
  },
  {
    "question": "During the operation of a four-stroke internal combustion tractor engine, during which specific stroke are both the intake and exhaust valves completely closed while the piston moves upward?",
    "options": ["Compression stroke", "Power stroke", "Intake stroke", "Exhaust stroke"],
    "answer": "Compression stroke"
  },
  {
    "question": "Which of the following chemical testing methods is used to verify the presence of active calcium carbonate (limestone) in a soil sample by observing structural effervescence?",
    "options": ["Treatment with dilute Hydrochloric acid", "Titration with sodium hydroxide solution", "Adding drops of silver nitrate indicator solution", "Mixing with concentrated sulfuric acid matrix"],
    "answer": "Treatment with dilute Hydrochloric acid"
  },
  {
    "question": "A devastating bacterial disease of poultry that induces high mortality, greenish-yellow diarrhea, and severe congestion of the comb and wattles is:",
    "options": ["Fowl cholera", "Newcastle disease", "Gumboro disease", "Coccidiosis"],
    "answer": "Fowl cholera"
  },
  {
    "question": "Which of the following plant nutrients acts as a central structural component of the chlorophyll molecule, meaning its complete absence induces intense interveinal chlorosis in older leaves?",
    "options": ["Magnesium", "Iron", "Manganese", "Zinc"],
    "answer": "Magnesium"
  },
  {
    "question": "In agricultural extension communication, the specific category of farmers who are the absolute first to accept and adopt a verified new technology within a rural community are classified as:",
    "options": ["Innovators", "Early adopters", "Early majority", "Laggards"],
    "answer": "Innovators"
  },
  {
    "question": "Which marketing function involves sorting agricultural commodities into distinct uniform categories based on established physical criteria like size, weight, and quality standards?",
    "options": ["Grading", "Standardization", "Packaging", "Processing"],
    "answer": "Grading"
  },
  {
    "question": "During the structural management of a plant nursery, the practice of gradually reducing water supply and removing shade nets to prepare delicate seedlings for open field conditions is called:",
    "options": ["Hardening off", "Pricking out", "Thinning out", "Suppression"],
    "answer": "Hardening off"
  },
  {
    "question": "Which of the following insect pests causes extensive damage to cocoa production by feeding on the pods and young shoots, injecting toxic saliva that causes necrotic lesions?",
    "options": ["Cocoa mirid (Sahlbergella singularis)", "Cocoa pod borer", "Mealybug vector lines", "Thrips species"],
    "answer": "Cocoa mirid (Sahlbergella singularis)"
  },
  {
    "question": "In the structural anatomy of the mammalian female reproductive system, the temporary endocrine structure that develops from a ruptured Graafian follicle after ovulation to secrete progesterone is the:",
    "options": ["Corpus luteum", "Corpus albicans", "Endometrium wall", "Infundibulum basin"],
    "answer": "Corpus luteum"
  },
  {
    "question": "Which type of financial credit record tracks a farmer's short-term repayment history, current outstanding debts, and overall creditworthiness for institutional banks?",
    "options": ["Credit statement ledger", "Farm inventory record", "Production analysis log", "Cash flow statement matrix"],
    "answer": "Credit statement ledger"
  },
  {
    "question": "During the maintenance of an irrigation network, what type of problem is caused by using untreated, hard underground borehole water containing high concentrations of dissolved sodium salts over consecutive years?",
    "options": ["Soil salinization and structural dispersion of clay particles", "Rapid structural dissolution of internal plastic emitter lines", "Complete elimination of native mycorrhizal soil fungal networks", "Excessive accelerated growth of deep-rooted floating weeds"],
    "answer": "Soil salinization and structural dispersion of clay particles"
  },
  {
    question: "Which of the following field survey techniques relies on the geometric principle of a 3:4:5 ratio to establish perfect right angles without a optical standard instrument?",
    options: [
      "A. Triangulation checking",
      "B. Tie-line validation",
      "C. The chord-intercept tracking method",
      "D. Pythagorean theorem layout offset"
    ],
    answer: "D. Pythagorean theorem layout offset"
  },
  {
    question: "A farm financial analysis evaluates a debt-to-equity ratio of 0.35. This analytical metric primarily informs the creditor regarding the farm business's long-term:",
    options: [
      "A. Liquidity threshold",
      "B. Solvency structure",
      "C. Short-run gross margin",
      "D. Operational efficiency"
    ],
    answer: "B. Solvency structure"
  },
  {
    question: "The reproductive pathology in farm animals where the placenta is not expelled within the standard physiological timeline after parturition is called:",
    options: [
      "A. Dystocia",
      "B. Retained placenta",
      "C. Mastitis complex",
      "D. Prolapse of the uterus"
    ],
    answer: "B. Retained placenta"
  },
  {
    question: "Which of the following parameters describes a specific micro-element deficiency that causes 'whip tail' disease in cauliflower crops because it prevents normal nitrogen assimilation?",
    options: [
      "A. Molybdenum",
      "B. Manganese",
      "C. Boron",
      "D. Iron"
    ],
    answer: "A. Molybdenum"
  },
  {
    question: "In poultry production, the intensive deep-litter housing layout configuration requires a baseline floor space allocation per adult layer bird of approximately:",
    options: [
      "A. 0.15 to 0.20 square meters",
      "B. 0.35 to 0.40 square meters",
      "C. 0.75 to 0.85 square meters",
      "D. 1.20 to 1.50 square meters"
    ],
    answer: "B. 0.35 to 0.40 square meters"
  },
  {
    question: "The specific economic phenomenon where a small percentage change in the price of an agricultural commodity results in a disproportionately larger percentage change in quantity demanded is:",
    options: [
      "A. Perfectly inelastic demand",
      "B. Price elastic demand",
      "C. Unitary elastic demand",
      "D. Price inelastic demand"
    ],
    answer: "B. Price elastic demand"
  },
  {
    question: "Which type of sub-surface drainage network consists of tiles or perforated pipes laid out in a parallel configuration down a uniform slope to lower high water tables?",
    options: [
      "A. Herringbone system",
      "B. Gridiron system",
      "C. Random system",
      "D. Interceptor system"
    ],
    answer: "B. Gridiron system"
  },
  {
    question: "The destructive fungal disease of oil palm leaves that causes dark brown sunken necrotic spots surrounded by a bright yellow halo in young seedlings is:",
    options: [
      "A. Vascular wilt",
      "B. Ganoderma trunk rot",
      "C. Anthracnose blast disease",
      "D. Freckle disease (*Cercospora elaeidis*)"
    ],
    answer: "D. Freckle disease (*Cercospora elaeidis*)"
  },
  {
    question: "In pasture improvement, the selective process of removing unpalatable, woody weeds from a paddock to prevent them from outcompeting pasture grasses is called:",
    options: [
      "A. Paddocking",
      "B. Mowing",
      "C. Eradication",
      "D. Spudding"
    ],
    answer: "D. Spudding"
  },
  {
    question: "Which of the following reproductive parameters refers to the surgical extraction of multiple embryos from a high-quality donor cow's reproductive tract to transfer into recipient surrogate cows?",
    options: [
      "A. Superovulation flushing",
      "B. Embryo flushing",
      "C. In-vitro fertilization",
      "D. Artificial insemination"
    ],
    answer: "B. Embryo flushing"
  },
  {
    question: "The chemical compound used in farm storage management as a highly effective gas fumigant to eliminate weevils inside sealed grain silos is:",
    options: [
      "A. Copper sulfate crystals",
      "B. Methyl bromide / Aluminium phosphide",
      "C. Malathion dust powder",
      "D. Formaldehyde solution"
    ],
    answer: "B. Methyl bromide / Aluminium phosphide"
  },
  {
    question: "A soil profile layer characterized by an intensive maximum accumulation of silicate clay, iron, aluminum oxides, and organic complexes washed down from upper horizons is the:",
    options: [
      "A. A-horizon (Zone of eluviation)",
      "B. B-horizon (Zone of illuviation)",
      "C. C-horizon (Parent material)",
      "D. O-horizon (Organic layer)"
    ],
    answer: "B. B-horizon (Zone of illuviation)"
  },
  {
    question: "Which forest resource policy configuration describes the selective felling of old or diseased trees to open up the forest canopy for light to trigger natural regeneration of younger seedlings?",
    options: [
      "A. Clear cutting system",
      "B. Shelterwood selection system",
      "C. Afforestation layout",
      "D. Taungya canopy system"
    ],
    answer: "B. Shelterwood selection system"
  },
  {
    question: "The essential livestock feed additive composed of micro-compounds like vitamins, amino acids, and trace minerals premixed into mass feed batches to prevent metabolic diseases is a:",
    options: [
      "A. Basal feed ration",
      "B. Feed premix supplement",
      "C. Roughage concentrate",
      "D. Succulent forage add"
    ],
    answer: "B. Feed premix supplement"
  },
  {
    question: "Which of the following insect mouthpart structures describes the feeding adaptation found in adult butterflies and moths that attack orchards by sucking fruit juices?",
    options: [
      "A. Mandibulate biting and chewing",
      "B. Piercing and sucking needle-stylets",
      "C. Siphoning tube proboscis",
      "D. Sponging labellum structure"
    ],
    answer: "C. Siphoning tube proboscis"
  },
  {
    question: "An agricultural extension teaching dynamic where a group of local farmers travel collectively to a research station to visually witness a successfully established farm project is a:",
    options: [
      "A. Method demonstration event",
      "B. Result verification test",
      "C. Farm field tour or agricultural excursion",
      "D. Mass advisory broadcast"
    ],
    answer: "C. Farm field tour or agricultural excursion"
  },
  {
    question: "The parasitic roundworm that spends its adult reproductive stage inside the small intestine of pigs, causing respiratory distress during its larval migration phase through the lungs, is:",
    options: [
      "A. *Taenia solium*",
      "B. *Ascaris suum*",
      "C. *Fasciola hepatica*",
      "D. *Haemonchus contortus*"
    ],
    answer: "B. *Ascaris suum*"
  },
  {
    question: "Which pricing strategy is deployed by agricultural marketing agencies when they intentionally fix retail prices high at harvest to establish a premium product image before slowly dropping them?",
    options: [
      "A. Penetration pricing",
      "B. Cost-plus baseline pricing",
      "C. Market skimming pricing",
      "D. Psychological bait pricing"
    ],
    answer: "C. Market skimming pricing"
  },{
    question: "The structural soil formation process that involves the mechanical migration and translocation of clay particles from the upper E-horizon down to the lower B-horizon is called:",
    options: [
      "A. Podzolization",
      "B. Lessivage (Illuviation)",
      "C. Laterization",
      "D. Humification"
    ],
    answer: "B. Lessivage (Illuviation)"
  },
  {
    question: "A piece of machinery engine component that transforms the linear reciprocating motion of the pistons directly into a continuous rotational output to drive the tractor flywheel is the:",
    options: [
      "A. Camshaft spindle",
      "B. Crankshaft assembly",
      "C. Connecting rod bar",
      "D. Differential axle"
    ],
    answer: "B. Crankshaft assembly"
  },
  {
    question: "During a farm land survey, a surveyor encounters a large, deep swamp blocking his path. Which of the following procedures is most appropriate to determine the length of the obstacle?",
    options: [
      "A. Direct chaining across the water surface",
      "B. Constructing parallel lines using offset chaining geometric principles",
      "C. Using an Abney level to guess the line alignment",
      "D. Discarding the survey layout configuration entirely"
    ],
    answer: "B. Constructing parallel lines using offset chaining geometric principles"
  },
  {
    question: "An economic evaluation of a large poultry farm indicates a Net Asset Ratio of 2.15. This specific analytical threshold proves that the farm business is highly:",
    options: [
      "A. Illiquid in the short run",
      "B. Solvent and financially stable in the long run",
      "C. Inefficient in feed conversion metrics",
      "D. Dependent on variable operational costs"
    ],
    answer: "B. Solvent and financially stable in the long run"
  },
  {
    question: "The standard physiological procedure where day-old layer chicks have a portion of their upper beak trimmed using a hot blade machine is primarily meant to prevent:",
    options: [
      "A. Coccidiosis transmission",
      "B. Cannibalism, feather pecking, and feed wastage",
      "C. Avian influenza spreading",
      "D. Early metabolic stunt disorders"
    ],
    answer: "B. Cannibalism, feather pecking, and feed wastage"
  },
  {
    question: "Which of the following plant nutrients functions as a core activator of the nitrate reductase enzyme, meaning its absolute deficiency causes severe nitrogen hunger symptoms in legumes?",
    options: [
      "A. Boron",
      "B. Molybdenum",
      "C. Copper",
      "D. Manganese"
    ],
    answer: "B. Molybdenum"
  },
  {
    question: "The viral animal disease that selectively attacks the epithelial cell linings of the cloven hooves and mouth in cattle, causing vesicle ruptures and severe salivation, is:",
    options: [
      "A. Anthrax sepsis",
      "B. Foot and mouth disease",
      "C. Brucellosis abortus",
      "D. Tuberculosis complex"
    ],
    answer: "B. Foot and mouth disease"
  },
  {
    question: "The marketing parameter that represents the pricing behavior where a corporate packing firm sets a very low price tier to intentionally drive local farm gate competitors out of business is called:",
    options: [
      "A. Penetration pricing strategy",
      "B. Predatory pricing strategy",
      "C. Skimming matrix pricing",
      "D. Cost-plus baseline markup"
    ],
    answer: "B. Predatory pricing strategy"
  },
  {
    question: "Which pattern of sub-surface farm drainage layout is implemented where a large main drain tube runs directly through a central depression area with independent parallel lateral pipes joining it from both sides at acute angles?",
    options: [
      "A. Gridiron system alignment",
      "B. Herringbone drainage system",
      "C. Random tracking pipeline",
      "D. Interceptor layout channel"
    ],
    answer: "B. Herringbone drainage system"
  },
  {
    question: "The destructive physiological plant disease of tomato crops characterized by dark, sunken, leathery spots on the blossom end of the fruit is caused by a structural deficiency of:",
    options: [
      "A. Nitrogen macromolecules",
      "B. Calcium ions",
      "C. Potassium minerals",
      "D. Boron micro-trace elements"
    ],
    answer: "B. Calcium ions"
  },
  {
    question: "The pasture improvement procedure that involves burning or mowing an overgrown paddock during the dry season to clear away dry, fibrous crop residue and stimulate fresh, succulent vegetative regrowth is called pasture:",
    options: [
      "A. Overseeding",
      "B. Renovation",
      "C. Paddocking",
      "D. Zero-grazing"
    ],
    answer: "B. Renovation"
  },
  {
    question: "During artificial insemination operations, collected mammalian semen doses must be stored long-term inside a specialized cryogenic container filled with liquid:",
    options: [
      "A. Carbon dioxide gas at 0°C",
      "B. Nitrogen at -196°C",
      "C. Ammonia refrigerant fluid",
      "D. Hydrogen tracking gas"
    ],
    answer: "B. Nitrogen at -196°C"
  },
  {
    question: "Which type of agricultural cooperative banking setup specializes in pulling short-term savings deposits from local farmers to provide low-interest emergency loans to members without demanding high property collateral?",
    options: [
      "A. Multi-purpose marketing society",
      "B. Thrift and credit cooperative society",
      "C. Collective production clearinghouse",
      "D. Wholesale input supply group"
    ],
    answer: "B. Thrift and credit cooperative society"
  },
  {
    question: "The forest logging management policy that restricts the cutting of indigenous economic trees until they have attained a specifically measured baseline trunk circumference is called the:",
    options: [
      "A. Clear felling system",
      "B. Girth control or minimum diameter limit system",
      "C. Coppicing forest layout",
      "D. Reforestation quota program"
    ],
    answer: "B. Girth control or minimum diameter limit system"
  },
  {
    question: "Which component of the bovine (ruminant) stomach functions as a fermentation vat packed with billions of symbiotic anaerobic bacteria and protozoa that break down cellulose walls?",
    options: [
      "A. Reticulum compartment",
      "B. Rumen (Paunch)",
      "C. Omasum folds",
      "D. Abomasum gland tissue"
    ],
    answer: "B. Rumen (Paunch)"
  },
  {
    question: "The parasitic roundworm *Haemonchus contortus*, which attaches directly to the stomach mucosal linings of sheep and goats to suck blood, causes a highly devastating clinical condition known as:",
    options: [
      "A. Liver fluke necrosis",
      "B. Parasitic gastroenteritis (Barber's pole worm disease)",
      "C. Tapeworm calcification",
      "D. Coccidiosis bleeding complex"
    ],
    answer: "B. Parasitic gastroenteritis (Barber's pole worm disease)"
  },
  {
    question: "Which of the following field tools is classified as an auxiliary survey element used to trace clear operational markings on the ground or to split standard chain lines into perpendicular layout segments?",
    options: [
      "A. Measuring tape line",
      "B. Cross-staff or optical square",
      "C. Prismatic lens frame",
      "D. Levelling leveling staff"
    ],
    answer: "B. Cross-staff or optical square"
  },
  {
    question: "The agricultural accounting ledger that records every dynamic entry of farm assets purchased, sold, or depreciated over an exact calendar year timeframe is the farm:",
    options: [
      "A. Cash receipts ledger",
      "B. Inventory and valuation record book",
      "C. Production log data sheet",
      "D. Payroll tracking statement"
    ],
    answer: "B. Inventory and valuation record book"
  },
  {
    question: "The silvicultural practice of cutting down a mature hardwood tree trunk close to the base layout level to purposely stimulate the growth of fresh, straight shoots from the remaining stump is called:",
    options: ["A. Pollarding", "B. Coppicing", "C. Thinning out", "D. Taungya canopying"],
    answer: "B. Coppicing"
  },
  {
    question: "An intensive livestock feeding ration that contains a highly concentrated proportion of proteins and carbohydrates with minimal fiber, explicitly formulated to maximize weight gain in meat animals, is a:",
    options: [
      "A. Basal maintenance feed",
      "B. Production concentrate ration",
      "C. Dry roughage forage mix",
      "D. Succulent silage block"
    ],
    answer: "B. Production concentrate ration"
  },
  {
    question: "Which group of economic insect pests possesses specialized rasping and sucking mouthpart components that scar the surface of young cocoa pods and cause leaf curling fields?",
    options: [
      "A. Pod borers (Caterpillars)",
      "B. Thrips",
      "C. Stem weevils",
      "D. Defoliating grasshoppers"
    ],
    answer: "B. Thrips"
  },
  {
    question: "An agricultural advisory technique where an extension officer schedules private face-to-face appointments directly inside an individual farmer's home or field plot to troubleshoot an agricultural crisis is classified as a:",
    options: [
      "A. Group extension method",
      "B. Individual extension method",
      "C. Mass media program delivery",
      "D. Result demonstration setup"
    ],
    answer: "B. Individual extension method"
  },
  {
    question: "The processing layout phase in oil palm fruit extraction where the harvested fruit bunches are treated with high-pressure steam inside a vessel to soften the pericarp and deactivate fat-splitting enzymes is:",
    options: [
      "A. Threshing (Stripping)",
      "B. Sterilization (Digestion cooking)",
      "C. Clarification filtering",
      "D. Kernel cracking separation"
    ],
    answer: "B. Sterilization (Digestion cooking)"
  },{
    question: "The structural soil degradation process typical of humid tropical regions where high rainfall causes intense leaching of silica, leaving an accumulation of insoluble iron and aluminum oxides, is called:",
    options: [
      "A. Podzolization",
      "B. Laterization",
      "C. Calcification",
      "D. Humification"
    ],
    answer: "B. Laterization"
  },
  {
    question: "During farm surveying operations, the error that occurs when the structural chain or tape drops down in a curve between two measuring stakes instead of remaining completely horizontal is known as:",
    options: [
      "A. Slope error alignment",
      "B. Sag error",
      "C. Temperature expansion distortion",
      "D. Ranging pole displacement"
    ],
    answer: "B. Sag error"
  },
  {
    question: "A farm record analysis shows that the asset-to-liability solvency assessment value is exactly 0.65. This financial calculation proves that the farm business is fundamentally:",
    options: [
      "A. Highly liquid in cash operations",
      "B. Insolvent and facing high risk of bankruptcy",
      "C. Operating with a high gross margin percentage",
      "D. Independent of fixed capital inputs"
    ],
    answer: "B. Insolvent and facing high risk of bankruptcy"
  },
  {
    question: "Which of the following tractor engine parts functions as a heavy wheel attached to the crankshaft that stores mechanical energy during power strokes to maintain a smooth engine speed during idling?",
    options: [
      "A. Camshaft gear",
      "B. Flywheel assembly",
      "C. Piston ring belt",
      "D. Differential clutch"
    ],
    answer: "B. Flywheel assembly"
  },
  {
    question: "The structural livestock housing practice where cattle are held on a concrete floor layout covered with a thick bedding layer of straw or wood shavings to capture dung and urine for organic fertilizer is a:",
    options: [
      "A. Battery cage cluster",
      "B. Deep-litter yard or loose housing yard",
      "C. Zero-grazing cubicle block",
      "D. Continuous open paddock enclosure"
    ],
    answer: "B. Deep-litter yard or loose housing yard"
  },
  {
    question: "Which class of soil mineral nutrients acts as a structural component of the middle lamella in plant cell walls and is crucial for root tip elongation?",
    options: [
      "A. Potassium",
      "B. Calcium",
      "C. Magnesium",
      "D. Phosphorus"
    ],
    answer: "B. Calcium"
  },
  {
    question: "The devastating viral disease of poultry that presents with respiratory distress, nervous twisted neck postures, and greenish watery stools, causing up to 100% mortality in non-vaccinated flocks, is:",
    options: [
      "A. Fowl pox virus",
      "B. Newcastle disease",
      "C. Gumboro disease complex",
      "D. Infectious coryza bacterial"
    ],
    answer: "B. Newcastle disease"
  },
  {
    question: "The pricing strategy applied when an agricultural producer group artificially sets an exceptionally low retail price baseline to capture massive volume inside a new territory before slowly raising prices over time is called:",
    options: [
      "A. Skimming price policy",
      "B. Penetration pricing strategy",
      "C. Cost-plus baseline markup",
      "D. Psychological price anchoring"
    ],
    answer: "B. Penetration pricing strategy"
  },
  {
    question: "Which sub-surface farm drainage configuration is explicitly deployed in small localized areas to lower a high water table under specific depressions without installing a broad parallel network?",
    options: [
      "A. Gridiron pipe grid",
      "B. Random drainage system",
      "C. Herringbone layout channel",
      "D. Interceptor intercepting line"
    ],
    answer: "B. Random drainage system"
  },
  {
    question: "The plant nutritional abnormality characterized by the yellowing of older leaves while the veins remain bright green is called interveinal chlorosis, and is a symptom of a deficiency in:",
    options: [
      "A. Nitrogen macromolecules",
      "B. Magnesium ions",
      "C. Phosphorus compounds",
      "D. Calcium wall minerals"
    ],
    answer: "B. Magnesium ions"
  },
  {
    question: "The pasture field operation of introducing high-yielding leguminous seeds directly into an already existing grass paddock without plowing or breaking up the soil profile is pasture:",
    options: [
      "A. Zero-grazing stocking",
      "B. Overseeding or sod-seeding",
      "C. Rotational renovation",
      "D. Spudding mechanical clear"
    ],
    answer: "B. Overseeding or sod-seeding"
  },
  {
    question: "During artificial insemination procedures, which chemical compound is added to collected animal semen doses to safeguard the sperm cell membranes against ice crystal disruption during freezing?",
    options: [
      "A. Formaldehyde solution",
      "B. Glycerol",
      "C. Copper sulfate crystals",
      "D. Sodium chloride saline"
    ],
    answer: "B. Glycerol"
  },
  {
    question: "Which type of institutional framework allows small-scale farmers to register an enterprise together to bypass expensive middlemen and sell their accumulated harvests directly to bulk food processing factories?",
    options: [
      "A. Multi-purpose credit union",
      "B. Cooperative marketing society",
      "C. Production farm estate",
      "D. Wholesale input supply firm"
    ],
    answer: "B. Cooperative marketing society"
  },
  {
    question: "The forest conservation mechanism where the state government temporarily bans the logging or exploitation of economic trees within a specific forest reserve area to allow for natural regeneration is a:",
    options: [
      "A. Taungya agro-permit program",
      "B. Forest closure or moratorium",
      "C. Coppicing clearance quota",
      "D. Selective thinning layout"
    ],
    answer: "B. Forest closure or moratorium"
  },
  {
    question: "In the ruminant stomach, the specific compartment that secretes hydrochloric acid and gastric enzymes like pepsin to initiate true enzymatic digestion is the:",
    options: [
      "A. Rumen paunch",
      "B. Abomasum",
      "C. Reticulum honey-comb",
      "D. Omasum leaves"
    ],
    answer: "B. Abomasum"
  },
  {
    question: "The highly fatal bacterial infection of cattle, sheep, and goats that is caused by *Bacillus anthracis* and characterized by sudden death with dark, uncoagulated blood exuding from natural body orifices is:",
    options: [
      "A. Brucellosis abortus",
      "B. Anthrax",
      "C. Black quarter sepsis",
      "D. Heartwater disease complex"
    ],
    answer: "B. Anthrax"
  },
  {
    question: "Which of the following field instruments is classified as an auxiliary layout element used explicitly for pulling and stretching line chains across rugged terrain to minimize sag errors?",
    options: [
      "A. Optical square frame",
      "B. Chain hook or tension handle",
      "C. Abney balance level",
      "D. Levelling staff matrix"
    ],
    answer: "B. Chain hook or tension handle"
  },
  {
    question: "An agricultural enterprise financial ledger that itemizes every individual item of expenditure alongside all matching income metrics generated over a production cycle to verify farm profitability is the:",
    options: [
      "A. Inventory asset register",
      "B. Farm profit and loss account statement",
      "C. Labor deployment ledger",
      "D. Production delivery record sheet"
    ],
    answer: "B. Farm profit and loss account statement"
  },
  {
    question: "The silvicultural pruning practice where the upper branches of an economic tree are systematically cut back at a specific height level to promote dense, low-level shoot regeneration for fodder production is called:",
    options: [
      "A. Coppicing base trimming",
      "B. Pollarding",
      "C. Clear-felling spacing",
      "D. Taungya canopy splitting"
    ],
    answer: "B. Pollarding"
  },
  {
    question: "A livestock ration formulated with a high proportion of fiber-rich plant materials like dried grasses, hay, and straw, designed to satisfy hunger and support baseline body metabolism without weight gain, is a:",
    options: [
      "A. Balanced production concentrate",
      "B. Maintenance roughage ration",
      "C. Succulent silage block",
      "D. Broiler finisher feed add"
    ],
    answer: "B. Maintenance roughage ration"
  },
  {
    question: "Which destructive insect pest vector possesses piercing and sucking mouthparts that feed on the phloem sap of cotton and vegetable crops while secreting honeydew that triggers sooty mold growth?",
    options: [
      "A. Stem borer larvae",
      "B. Whiteflies (*Bemisia tabaci*)",
      "C. Grain weevils",
      "D. Defoliating leaf beetles"
    ],
    answer: "B. Whiteflies (*Bemisia tabaci*)"
  },
  {
    question: "An agricultural advisory approach where an extension agent organizes a specialized field seminar at a centrally located demonstration plot to teach a large gathering of local farmers a new step-by-step planting layout technique is an:",
    options: [
      "A. Individual contact channel",
      "B. Group extension method",
      "C. Mass media program delivery",
      "D. Audio-visual broadcast"
    ],
    answer: "B. Group extension method"
  },
  {
    question: "The processing phase in standard rice production where harvested grains are parboiled by soaking in warm water and steaming before drying is primarily intended to minimize:",
    options: [
      "A. Storage weevil damage risk",
      "B. Grain breakage during milling",
      "C. Moisture content parameters",
      "D. Soil dust contamination levels"
    ],
    answer: "B. Grain breakage during milling"
  }, {
    question: "The legal land tenure system where land ownership is vested in the state or community, and individuals are granted temporary rights to cultivate it without the power of absolute sale, is known as:",
    options: [
      "A. Freehold tenure system",
      "B. Usufructuary tenure system",
      "C. Leasehold commercial tenure",
      "D. Tenant-at-will tenure"
    ],
    answer: "B. Usufructuary tenure system"
  },
  {
    question: "In farm machinery, the specific component of a disc plow that cuts horizontally through the soil under the furrow slice to clean and invert it is the:",
    options: [
      "A. Disc scraper",
      "B. Disc coulter",
      "C. Plow share",
      "D. Furrow wheel"
    ],
    answer: "A. Disc scraper"
  },
  {
    question: "During a farm land survey, the baseline measurement error that is caused by wind blowing the chain or tape off a straight horizontal alignment between two ranging poles is classified as a:",
    options: [
      "A. Systematic error",
      "B. Cumulative error",
      "C. Random or accidental error",
      "D. Structural instrument error"
    ],
    answer: "C. Random or accidental error"
  },
  {
    question: "A farm enterprise budget shows that the asset turnover ratio is 0.15. This specific analytical metric primarily indicates the farm business's overall:",
    options: [
      "A. Solvency threshold",
      "B. Long-term liability risk",
      "C. Capital investment liquidity",
      "D. Resource-use asset efficiency"
    ],
    answer: "D. Resource-use asset efficiency"
  },
  {
    question: "The standard physiological procedure where the tail of a young lamb is removed shortly after birth using a docking iron or elastrator ring is meant to prevent:",
    options: [
      "A. Coccidiosis contamination",
      "B. Blowfly strike (myiasis) and fecal contamination",
      "C. Early muscle stunting disorders",
      "D. Mastitis disease complex"
    ],
    answer: "B. Blowfly strike (myiasis) and fecal contamination"
  },
  {
    question: "Which of the following mineral plant nutrients acts as a structural component of the phytin molecule and is highly essential for energy conservation and cell division?",
    options: [
      "A. Potassium",
      "B. Calcium",
      "C. Phosphorus",
      "D. Magnesium"
    ],
    answer: "C. Phosphorus"
  },
  {
    question: "The viral animal disease that attacks the nervous system of mammals, causing hyper-salivation, hydrophobia, aggression, and paralysis, and is typically transmitted via infected bites, is:",
    options: [
      "A. Anthrax sepsis",
      "B. Foot and mouth disease",
      "C. Rabies",
      "D. Brucellosis abortus"
    ],
    answer: "C. Rabies"
  },
  {
    question: "The marketing parameter that represents the pricing behavior where a corporate packing firm sets a very high initial price for a premium product to target high-income consumers before dropping it is:",
    options: [
      "A. Penetration pricing strategy",
      "B. Market skimming pricing strategy",
      "C. Cost-plus baseline markup",
      "D. Predatory pricing strategy"
    ],
    answer: "B. Market skimming pricing strategy"
  },
  {
    question: "Which pattern of sub-surface farm drainage layout is implemented where a large main drain tube is connected to lateral pipes that cross at acute angles from one side only to lower high water tables along a steep hillside?",
    options: [
      "A. Gridiron system alignment",
      "B. Natural or random tracking",
      "C. Interceptor drainage system",
      "D. Herringbone layout channel"
    ],
    answer: "C. Interceptor drainage system"
  },
  {
    question: "The destructive plant disease of cowpea crops characterized by the sudden wilting of the plant and brown discolouration of the vascular bundles inside the stem tissue is caused by:",
    options: [
      "A. Cassava mosaic virus",
      "B. *Fusarium oxysporum* (Fungus)",
      "C. *Xanthomonas* species (Bacterium)",
      "D. Root-knot nematodes"
    ],
    answer: "B. *Fusarium oxysporum* (Fungus)"
  },
  {
    question: "The pasture improvement procedure that involves sowing improved forage seeds into an existing pasture without plowing up the native grass profile to boost nutrition levels is called pasture:",
    options: [
      "A. Paddocking",
      "B. Over-sowing (Reseeding)",
      "C. Zero-grazing stocking",
      "D. Deferred rotational grazing"
    ],
    answer: "B. Over-sowing (Reseeding)"
  },
  {
    question: "During artificial insemination operations, which chemical component functions as a primary nutrient source in the extender solution to maintain the metabolic survival of sperm cells during storage?",
    options: [
      "A. Egg yolk or fructose",
      "B. Glycerol fluid",
      "C. Antibiotic mix",
      "D. Sodium chloride saline"
    ],
    answer: "A. Egg yolk or fructose"
  },
  {
    question: "Which type of agricultural credit cooperative banking setup specializes in pooling local community resources to clear off short-term debts and purchase input supplies in bulk for redistribution?",
    options: [
      "A. Cooperative thrift and credit society",
      "B. Wholesale consumer clearinghouse",
      "C. Multi-purpose marketing society",
      "D. Production farm estate union"
    ],
    answer: "A. Cooperative thrift and credit society"
  },
  {
    question: "The forest logging management policy that selectively removes trees that are over-crowded to open up the canopy space for better light and root development is called:",
    options: [
      "A. Clear felling system",
      "B. Thinning out",
      "C. Coppicing forest layout",
      "D. Reforestation quota program"
    ],
    answer: "B. Thinning out"
  },
  {
    question: "Which compartment of the bovine (ruminant) stomach functions primarily to absorb water, mineral elements, and short-chain volatile fatty acids from the passing digesta?",
    options: [
      "A. Reticulum compartment",
      "B. Rumen fermentation vat",
      "C. Omasum (Manyplies)",
      "D. Abomasum gland tissue"
    ],
    answer: "C. Omasum (Manyplies)"
  },
  {
    question: "The parasitic nematode worm *Meloidogyne* species, which attacks the root structures of crops like tomatoes and cowpeas, causes a highly devastating clinical condition known as:",
    options: [
      "A. Liver fluke necrosis",
      "B. Root-knot galls",
      "C. Tapeworm calcification",
      "D. Coccidiosis bleeding complex"
    ],
    answer: "B. Root-knot galls"
  },
  {
    question: "Which of the following field survey tools is classified as an auxiliary tracking element used explicitly for measuring offset distances perpendicularly from a main chain line?",
    options: [
      "A. Cross-staff or offset staff",
      "B. Prismatic lens frame",
      "C. Gunter's metal chain link",
      "D. Levelling leveling staff"
    ],
    answer: "A. Cross-staff or offset staff"
  },
  {
    question: "The agricultural accounting ledger that lists all immediate business cash expenses alongside all corresponding liquid income metrics generated over a direct calendar month is the:",
    options: [
      "A. Inventory asset register",
      "B. Production log data sheet",
      "C. Cash book summary sheet",
      "D. Balance sheet tracking statement"
    ],
    answer: "C. Cash book summary sheet"
  },
  {
    question: "The silvicultural practice of trimming off the lower branch structures of young timber trees to ensure the growth of a knot-free, straight log profile is called:",
    options: [
      "A. Pollarding",
      "B. Pruning",
      "C. Thinning out",
      "D. Taungya canopying"
    ],
    answer: "B. Pruning"
  },
  {
    question: "An intensive livestock feeding ration that is explicitly formulated with high calcium, phosphorus, and protein percentages to maximize milk output from dairy cattle is a:",
    options: [
      "A. Basal maintenance feed",
      "B. Lactation production ration",
      "C. Dry roughage forage mix",
      "D. Weaner starter mash block"
    ],
    answer: "B. Lactation production ration"
  },
  {
    question: "Which group of economic insect pests possesses specialized chewing and biting mouthparts that defoliate cereal and forage crops during locust outbreak phases?",
    options: [
      "A. Pod borers (Caterpillars)",
      "B. Sucking aphids",
      "C. Variegated grasshoppers (*Zonaocerus variegatus*)",
      "D. Thrips vector complex"
    ],
    answer: "C. Variegated grasshoppers (*Zonaocerus variegatus*)"
  },
  {
    question: "An agricultural extension teaching framework where advisory agents use a combination of mass media publications and local farm visits to target scattered farmers is a:",
    options: [
      "A. Single individual method",
      "B. Group instructional course",
      "C. Combined multi-channel extension method",
      "D. Closed group advisory session"
    ],
    answer: "C. Combined multi-channel extension method"
  },
  {
    question: "The processing layout phase in ginger preservation where the harvested rhizomes are peeled, boiled in water, and dried under controlled temperature settings is meant to prevent:",
    options: [
      "A. Early storage weevil risks",
      "B. Discolouration and chemical rot degradation",
      "C. Moisture retention parameter spikes",
      "D. Core dirt particle adhesion"
    ],
    answer: "B. Discolouration and chemical rot degradation"
  },
  {
    question: "A high soil acidity level with a pH scale below 5.0 is primarily stabilized by an excessive concentration of which exchangeable positive ions on the exchange complex?",
    options: [
      "A. Sodium and Potassium ions",
      "B. Calcium and Magnesium minerals",
      "C. Aluminum and Hydrogen ions",
      "D. Iron oxide complexes"
    ],
    answer: "C. Aluminum and Hydrogen ions"
  }
    
]
};

let activeQuestions = [];
let currentIndex = 0;
let userAnswers = {};
let timeLeft = 0; 
let timerInterval;
let currentCandidateName = ""; // Track candidate name for history logs

function initializeDashboard() {
    const container = document.getElementById('subject-checkboxes');
    container.innerHTML = ''; 
    
    Object.keys(questionBank).forEach(subject => {
        const cleanName = subject.replace('_', ' ');
        const label = document.createElement('label');
        label.style.display = 'block';
        label.style.margin = '10px 0';
        label.innerHTML = `
            <input type="checkbox" name="selected-subjects" value="${subject}">
            ${cleanName} (${questionBank[subject].length} Questions loaded)
        `;
        container.appendChild(label);
    });

    displaySavedHistory(); // Render score archive onto login landing page
}

function launchMockExam() {
    currentCandidateName = document.getElementById('student-name').value.trim();
    if (!currentCandidateName) {
        alert("Access Denied: Please fill in your Candidate Name to log in.");
        return;
    }

    const checkboxes = document.querySelectorAll('input[name="selected-subjects"]:checked');
    if (checkboxes.length === 0) {
        alert("Configuration Error: You must select at least one subject to start your practice.");
        return;
    }

    activeQuestions = [];
    userAnswers = {};

    checkboxes.forEach(box => {
        const subjectPool = questionBank[box.value];
        let shuffled = [...subjectPool].sort(() => 0.5 - Math.random());
        let selected = shuffled.slice(0, Math.min(20, subjectPool.length));
        activeQuestions = activeQuestions.concat(selected);
    });

    timeLeft = checkboxes.length * 20 * 40; 
    currentIndex = 0;

    document.getElementById('exam-title').innerText = `Resonance Portal - Candidate: ${currentCandidateName}`;
    document.getElementById('welcome-screen').classList.add('hidden');
    document.getElementById('exam-screen').classList.remove('hidden');

    loadQuestion();
    startTimer();
}

function loadQuestion() {
    const qData = activeQuestions[currentIndex];
    
    // DIAGRAM HANDLING LOGIC
    const imgContainer = document.getElementById('question-diagram-container');
    const imgElement = document.getElementById('question-image');
    
    if (qData.image) {
        imgElement.src = qData.image;
        imgContainer.classList.remove('hidden'); // Show layout box if file row is declared
    } else {
        imgContainer.classList.add('hidden');    // Hide layout box if no diagram image exists
    }

    document.getElementById('question-text').innerHTML = `<strong>Question ${currentIndex + 1} of ${activeQuestions.length}:</strong><br><br>${qData.question}`;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    qData.options.forEach(option => {
        const isChecked = userAnswers[currentIndex] === option ? 'checked' : '';
        const label = document.createElement('label');
        label.className = 'option-label';
        label.innerHTML = `
            <input type="radio" name="answer" value="${option}" ${isChecked} onchange="saveAnswer('${option}')">
            ${option}
        `;
        optionsContainer.appendChild(label);
    });

    document.getElementById('prev-btn').disabled = currentIndex === 0;
    document.getElementById('next-btn').disabled = currentIndex === activeQuestions.length - 1;
}

function saveAnswer(selectedOption) { userAnswers[currentIndex] = selectedOption; }
function nextQuestion() { if (currentIndex < activeQuestions.length - 1) { currentIndex++; loadQuestion(); } }
function prevQuestion() { if (currentIndex > 0) { currentIndex--; loadQuestion(); } }

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert("Time expired! your speed is to low, it will be automatically submitted.");
            evaluateResults();
        } else {
            timeLeft--;
            const mins = Math.floor(timeLeft / 60).toString().padStart(2, '0');
            const secs = (timeLeft % 60).toString().padStart(2, '0');
            document.getElementById('timer').innerText = `Time Left: ${mins}:${secs}`;
        }
    }, 1000);
}

function confirmSubmit() {
    if (confirm("Are you ready to submit your exam sheet for Mr Gbadamosi's grading?")) {
        clearInterval(timerInterval);
        evaluateResults();
    }
}

function evaluateResults() {
    let score = 0;
    const reviewContainer = document.getElementById('review-container');
    reviewContainer.innerHTML = ''; 

    activeQuestions.forEach((q, idx) => {
        const selected = userAnswers[idx] || "No Answer Selected";
        const isCorrect = selected === q.answer;
        if (isCorrect) score++;

        const div = document.createElement('div');
        div.className = 'review-item';
        div.innerHTML = `
            <p><strong>Q${idx + 1}: ${q.question}</strong></p>
            <p class="${isCorrect ? 'correct-ans' : 'wrong-ans'}">Your Choice: ${selected}</p>
            <p class="correct-ans">Correct Answer: ${q.answer}</p>
        `;
        reviewContainer.appendChild(div);
    });

    const percent = ((score / activeQuestions.length) * 100).toFixed(1);
    document.getElementById('score-text').innerText = `Review Sheet Generated!\nScore: ${score} out of ${activeQuestions.length}`;
    document.getElementById('percentage-text').innerText = `${percent}%`;
    
    // NEW: Save parameters straight to PC's persistent localized storage engine
    saveAttemptToLocalStorage(currentCandidateName, score, activeQuestions.length, percent);

    document.getElementById('exam-screen').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');
}

// LOCAL STORAGE PERSISTENCE ENGINE FUNCTIONS
function saveAttemptToLocalStorage(name, score, total, percent) {
    let history = JSON.parse(localStorage.getItem('resonance_cbt_history')) || [];
    
    const timestamp = new Date().toLocaleString();
    const performanceRecord = {
        name: name,
        score: `${score}/${total}`,
        percentage: `${percent}%`,
        date: timestamp
    };
    
    history.unshift(performanceRecord); // Push new record to the top of the history list
    localStorage.setItem('resonance_cbt_history', JSON.stringify(history));
}

function displaySavedHistory() {
    const historyLog = document.getElementById('history-log');
    let history = JSON.parse(localStorage.getItem('resonance_cbt_history')) || [];
    
    if (history.length === 0) {
        historyLog.innerHTML = "No past attempts recorded on this PC yet.";
        return;
    }
    
    let htmlContent = "<table style='width:100%; text-align:left; border-collapse:collapse;'>";
    htmlContent += "<tr style='border-bottom:2px solid #cbd5e1;'><th>Date/Time</th><th>Candidate</th><th>Score</th><th>%</th></tr>";
    
    history.forEach(item => {
        htmlContent += `<tr style='border-bottom:1px solid #e2e8f0; height:30px;'>
            <td>${item.date}</td>
            <td><strong>${item.name}</strong></td>
            <td>${item.score}</td>
            <td style='color:#2563eb; font-weight:bold;'>${item.percentage}</td>
        </tr>`;
    });
    
    htmlContent += "</table>";
    historyLog.innerHTML = htmlContent;
}

function clearHistoryLog() {
    if (confirm("Are you sure you want to permanently erase all saved score history records?")) {
        localStorage.removeItem('resonance_cbt_history');
        displaySavedHistory();
    }
}

function resetApp() {
    document.getElementById('result-screen').classList.add('hidden');
    document.getElementById('welcome-screen').classList.remove('hidden');
    document.getElementById('student-name').value = '';
    initializeDashboard();
}

function pressCalc(val) { document.getElementById('calc-display').value += val; }
function clearCalc() { document.getElementById('calc-display').value = ''; }
function solveCalc() {
    try {
        let text = document.getElementById('calc-display').value;
        if(text) document.getElementById('calc-display').value = eval(text);
    } catch(err) {
        document.getElementById('calc-display').value = 'Error';
    }
}

window.onload = function() { initializeDashboard(); };
