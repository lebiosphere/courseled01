input.onButtonPressed(Button.A, function () {
    pos1 += 1
    pos2 += 1
})
let strip = neopixel.create(DigitalPin.P0, 30, NeoPixelMode.RGB)
strip.showColor(neopixel.colors(NeoPixelColors.White))
basic.pause(100)
strip.showColor(neopixel.colors(NeoPixelColors.Black))
let pos1 = 0
let pos2 = 0
while (Math.max(pos1, pos2) < 29) {
    strip.setPixelColor(pos1, neopixel.colors(NeoPixelColors.Red))
    strip.setPixelColor(pos2, neopixel.colors(NeoPixelColors.Green))
    strip.show()
}
