'use client';

import { useMemo, useState } from 'react';
import { OptionButton } from '@/components/OptionButton';
import { ScreenShell } from '@/components/ScreenShell';
import { buildRecommendations } from '@/lib/recommendations';
import { CraftChoice, MoodChoice, YarnInput, YarnWeight } from '@/lib/types';

const craftOptions: CraftChoice[] = ['knit', 'crochet', 'either'];
const moodOptions: MoodChoice[] = ['quick win', 'use it up', 'practical', 'cute', 'pick for me'];
const weightOptions: YarnWeight[] = ['lace', 'fingering', 'sport', 'dk', 'worsted', 'bulky', 'super bulky'];

export default function Home() {
  const [step, setStep] = useState(0);
  const [craft, setCraft] = useState<CraftChoice>('either');
  const [mood, setMood] = useState<MoodChoice>('pick for me');
  const [yarn, setYarn] = useState<YarnInput>({ weight: 'worsted', yardage: 320, skeins: 3, fiber: '' });

  const recommendations = useMemo(() => buildRecommendations(craft, yarn, mood), [craft, mood, yarn]);

  const nextStep = () => setStep((s) => Math.min(s + 1, 4));
  const prevStep = () => setStep((s) => Math.max(s - 1, 0));

  const canContinue =
    step === 2 ? yarn.yardage > 0 && yarn.skeins > 0 : true;

  if (step === 0) {
    return (
      <ScreenShell
        title="Find the perfect project for your stash"
        subtitle="Tell us what yarn you already have and we'll suggest cozy, realistic next-makes."
      >
        <div className="space-y-4">
          <p className="rounded-2xl bg-mauve/50 px-4 py-3 text-sm text-stone-700">
            Built for mobile moments: on the couch, in a yarn aisle, or while planning your next weekend make.
          </p>
          <button
            type="button"
            onClick={nextStep}
            className="w-full rounded-2xl bg-rosewood px-4 py-3 text-sm font-semibold text-white"
          >
            Start Whispering
          </button>
        </div>
      </ScreenShell>
    );
  }

  if (step === 1) {
    return (
      <ScreenShell title="What do you want to make?" subtitle="Choose your craft style.">
        <div className="space-y-3">
          {craftOptions.map((option) => (
            <OptionButton key={option} label={option} selected={craft === option} onClick={() => setCraft(option)} />
          ))}
        </div>
        <footer className="mt-6 flex gap-3">
          <button type="button" onClick={prevStep} className="w-1/3 rounded-2xl border border-stone-300 px-3 py-2 text-sm">
            Back
          </button>
          <button
            type="button"
            onClick={nextStep}
            className="w-2/3 rounded-2xl bg-rosewood px-3 py-2 text-sm font-semibold text-white"
          >
            Continue
          </button>
        </footer>
      </ScreenShell>
    );
  }

  if (step === 2) {
    return (
      <ScreenShell title="Tell us about your yarn" subtitle="No pressure—just enough detail for good suggestions.">
        <div className="space-y-4">
          <label className="block text-sm font-medium text-stone-700">
            Yarn weight
            <select
              className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm"
              value={yarn.weight}
              onChange={(event) => setYarn((previous) => ({ ...previous, weight: event.target.value as YarnWeight }))}
            >
              {weightOptions.map((weight) => (
                <option key={weight} value={weight}>
                  {weight}
                </option>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm font-medium text-stone-700">
              Yardage
              <input
                type="number"
                min={1}
                value={yarn.yardage}
                onChange={(event) => setYarn((previous) => ({ ...previous, yardage: Number(event.target.value) }))}
                className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm font-medium text-stone-700">
              Skeins
              <input
                type="number"
                min={1}
                value={yarn.skeins}
                onChange={(event) => setYarn((previous) => ({ ...previous, skeins: Number(event.target.value) }))}
                className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm"
              />
            </label>
          </div>

          <label className="block text-sm font-medium text-stone-700">
            Fiber (optional)
            <input
              type="text"
              placeholder="e.g. merino, cotton blend"
              value={yarn.fiber}
              onChange={(event) => setYarn((previous) => ({ ...previous, fiber: event.target.value }))}
              className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm"
            />
          </label>
        </div>

        <footer className="mt-6 flex gap-3">
          <button type="button" onClick={prevStep} className="w-1/3 rounded-2xl border border-stone-300 px-3 py-2 text-sm">
            Back
          </button>
          <button
            type="button"
            disabled={!canContinue}
            onClick={nextStep}
            className="w-2/3 rounded-2xl bg-rosewood px-3 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Continue
          </button>
        </footer>
      </ScreenShell>
    );
  }

  if (step === 3) {
    return (
      <ScreenShell title="What's your mood today?" subtitle="We'll tune ideas to your energy level.">
        <div className="space-y-3">
          {moodOptions.map((option) => (
            <OptionButton key={option} label={option} selected={mood === option} onClick={() => setMood(option)} />
          ))}
        </div>

        <footer className="mt-6 flex gap-3">
          <button type="button" onClick={prevStep} className="w-1/3 rounded-2xl border border-stone-300 px-3 py-2 text-sm">
            Back
          </button>
          <button
            type="button"
            onClick={nextStep}
            className="w-2/3 rounded-2xl bg-rosewood px-3 py-2 text-sm font-semibold text-white"
          >
            See Ideas
          </button>
        </footer>
      </ScreenShell>
    );
  }

  return (
    <ScreenShell title="Your Yarn Whispered Back" subtitle="Three realistic ideas, picked from your stash profile.">
      <div className="space-y-4">
        {recommendations.map((recommendation) => (
          <article key={recommendation.label} className="rounded-2xl border border-stone-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-rosewood/70">{recommendation.label}</p>
            <h2 className="mt-1 text-lg font-semibold text-rosewood">{recommendation.title}</h2>
            <p className="mt-1 text-sm font-medium text-pine">{recommendation.patternType}</p>
            <p className="mt-2 text-sm leading-relaxed text-stone-700">{recommendation.reason}</p>
          </article>
        ))}
      </div>

      <footer className="mt-6 flex gap-3">
        <button type="button" onClick={prevStep} className="w-1/2 rounded-2xl border border-stone-300 px-3 py-2 text-sm">
          Back
        </button>
        <button
          type="button"
          onClick={() => setStep(0)}
          className="w-1/2 rounded-2xl bg-rosewood px-3 py-2 text-sm font-semibold text-white"
        >
          Start Over
        </button>
      </footer>
    </ScreenShell>
  );
}
