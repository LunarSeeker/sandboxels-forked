elements.roomium = {
    behavior: behaviors.WALL,
    category: "special",
    color: "#ff7002",
    state: "solid",
    tick: function (pixel) {
        doDefaults(pixel)
        if (pixel.freq !== undefined && pixelTicks % (pixel.freq * 4) !== 0) return
        var coords = circleCoords(pixel.x + 1, pixel.y + 1, Math.max(3, (Math.floor(Math.random() * 4) + 3)))
        for (var i = 0; i < coords.length; i++) {
            var coord = coords[i]
            if (isEmpty(coord.x, coord.y) && !outOfBounds(coord.x, coord.y)) {
                createPixel("wall", coord.x, coord.y)
            }
        }
    }
}
