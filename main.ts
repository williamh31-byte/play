input.onButtonPressed(Button.A, function () {
    music.play(music.tonePlayable(330, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    basic.showIcon(IconNames.SmallHeart)
})
input.onButtonPressed(Button.AB, function () {
    music.play(music.tonePlayable(247, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    basic.showIcon(IconNames.Tortoise)
})
input.onButtonPressed(Button.B, function () {
    music.play(music.tonePlayable(294, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    basic.showIcon(IconNames.Heart)
})
basic.forever(function () {
	
})
