# Run from the repository root with Rscript --vanilla.
set.seed(61743)

palette <- c("#6F876E", "#78836A", "#A29781", "#9FA596")
count <- 63
progress <- runif(count)^0.8
jitter <- runif(count) - runif(count)
cloud <- data.frame(
  x = 10 + 64 * progress + 9 * jitter,
  y = 93 - 25 * progress + (22 - 12 * progress) * jitter,
  radius = runif(count, 0.37, 0.72),
  color = sample(palette, count, replace = TRUE),
  opacity = 0.22 + 0.42 * progress
)

# A narrow ribbon rolls around its long axis as its centerline rises.
grid <- expand.grid(along = 0:23, across = 0:6)
count <- nrow(grid)
u <- (grid$along + runif(count, -0.27, 0.27)) / 23
v <- 2 * (grid$across + runif(count, -0.19, 0.19)) / 6 - 1
twist <- 4.8 * u - 0.45
width <- 11 + 10 * sin(pi * u)
depth <- v * sin(twist)
surface <- data.frame(
  x = 51 + 80 * u + 11 * depth,
  y = 70 - 35 * u + 14 * sin(2 * pi * u) + width * v * cos(twist) + 10 * depth^2,
  radius = 0.54 + 0.17 * (depth + 1) + runif(count, 0, 0.16),
  color = sample(palette, count, replace = TRUE, prob = c(5, 2, 1, 2)),
  opacity = 0.43 + 0.22 * (depth + 1)
)

points <- rbind(cloud, surface[order(depth), ])
circles <- sprintf(
  '  <circle cx="%.2f" cy="%.2f" r="%.2f" fill="%s" opacity="%.2f"/>',
  points$x, points$y, points$radius, points$color, points$opacity
)

writeLines(
  c('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 112">', circles, '</svg>'),
  "static/card/signature.svg"
)
