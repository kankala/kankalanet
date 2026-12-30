package main

// sample returns the stage and its progress (0–1000) as one integer.
// Both scenarios finish in under five seconds.
//
//go:wasmexport sample
func sample(mode, elapsedMS int32) int32 {
	durations := [3]int32{1200, 1500, 1500}
	if mode == 2 {
		durations = [3]int32{1000, 1500, 1800}
	}

	for stage, duration := range durations {
		if elapsedMS < duration {
			return int32(stage)*1001 + max(0, elapsedMS)*1000/duration
		}
		elapsedMS -= duration
	}

	return 3 * 1001
}

func main() {
	// Keep the runtime available for repeated demonstrations.
	select {}
}
