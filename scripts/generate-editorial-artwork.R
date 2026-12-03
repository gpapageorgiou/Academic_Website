# Run from the repository root: Rscript --vanilla scripts/generate-editorial-artwork.R [output.svg]
args <- commandArgs(trailingOnly = TRUE)
output <- if (length(args)) args[1] else "assets/card/preview/identity/home/original-folded-surface.svg"
set.seed(27481)

palette <- c("#7B8063", "#6D7454", "#A29986", "#987A5D", "#B3A58F")

# A dispersed cloud narrows toward the left edge of the folded surface.
cloud_count <- 76
progress <- runif(cloud_count)^0.76
spread <- 103 - 68 * progress
jitter <- runif(cloud_count) - runif(cloud_count)
cloud <- data.frame(
  x = 24 + 207 * progress + 16 * jitter,
  y = 366 - 66 * progress + 13 * sin(progress * pi) + spread * jitter,
  radius = runif(cloud_count, 0.8, 1.85),
  fill = sample(palette, cloud_count, replace = TRUE),
  opacity = 0.25 + 0.42 * progress,
  depth = -2
)

# Sample a twisting ribbon in three dimensions, then project it obliquely.
lattice <- expand.grid(row = 0:34, column = 0:7)
count <- nrow(lattice)
t <- (lattice$row + runif(count, -0.24, 0.24)) / 34
cross <- 2 * (lattice$column + runif(count, -0.25, 0.25)) / 7 - 1
theta <- -0.55 + 1.75 * pi * t
twist <- theta + 0.38 * sin(2 * pi * t)
width <- 30 + 70 * sin(pi * (0.12 + 0.80 * t))
center_x <- 162 + 329 * t + 26 * sin(2 * pi * t)
center_y <- 280 - 105 * t + 63 * sin(2 * pi * t + 0.48)
x <- width * cross * sin(twist)
y <- width * cross * cos(twist)
z <- (14 + 26 * sin(pi * t)) * cross^2 * sin(twist)
depth <- x / width + 0.35 * sin(theta) + t * 0.25
near <- pmin(1, pmax(0, (depth + 1.2) / 2.4))
shades <- ifelse(near > 0.65, "#7B8063", "#A29986")
accent <- runif(count) < 0.23
shades[accent] <- sample(palette, sum(accent), replace = TRUE)
surface <- data.frame(
  x = center_x + 0.52 * x + 0.37 * y,
  y = center_y + y + z,
  radius = 1.3 + 1.18 * near + runif(count, 0, 0.52),
  fill = shades,
  opacity = 0.43 + 0.46 * near + runif(count, 0, 0.10),
  depth = depth
)

dots <- rbind(cloud, surface)
dots <- dots[order(dots$depth), ]
circles <- sprintf(
  '  <circle cx="%.2f" cy="%.2f" r="%.2f" fill="%s" opacity="%.2f"/>',
  dots$x, dots$y, dots$radius, dots$fill, dots$opacity
)

writeLines(
  c('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 35 540 400">', circles, '</svg>'),
  output
)
