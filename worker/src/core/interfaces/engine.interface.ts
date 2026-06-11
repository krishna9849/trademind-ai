export interface Engine<TInput, TOutput> {
  analyze(input: TInput): TOutput;
}