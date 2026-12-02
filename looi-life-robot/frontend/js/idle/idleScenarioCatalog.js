export const IDLE_SCENARIO_GLOBAL_DEFAULTS = Object.freeze({
  speedScale: 1,
  durationScale: 1,
  rampMs: 50,
  angularSign: 1
});

export const IDLE_SCENARIO_TYPES = Object.freeze({
  BODY: "body",
  HEAD: "head",
  BODY_HEAD: "body_head"
});

export const IDLE_SCENARIO_AVAILABILITY = Object.freeze({
  ALWAYS: "always",
  CONVERSATION_ACTIVE: "conversation_active",
  CONVERSATION_INACTIVE: "conversation_inactive"
});

export const IDLE_SCENARIOS = Object.freeze([
  idleScenario({
    id: "idle_custom_15",
    title: "Head down and default",
    description: "Head dips down, then returns to default.",
    animationType: IDLE_SCENARIO_TYPES.HEAD,
    steps: [
      headPitch(600, 350, 120),
      headPitch(570, 350, 120)
    ]
  }),
  idleScenario({
    id: "idle_custom_13_copy",
    title: "Head multi up down last ToP",
    description: "Head moves between bottom/default and finishes at top.",
    pairWith: "idle_custom_11",
    animationType: IDLE_SCENARIO_TYPES.HEAD,
    steps: [
      headPitch(590, 350, 0),
      headPitch(570, 350, 0),
      headPitch(590, 350, 0),
      headPitch(570, 350, 0),
      headPitch(530, 350, 120)
    ]
  }),
  idleScenario({
    id: "idle_custom_13",
    title: "Head single up and down",
    description: "Head moves down/default twice.",
    animationType: IDLE_SCENARIO_TYPES.HEAD,
    steps: [
      headPitch(590, 350, 0),
      headPitch(570, 350, 0),
      headPitch(590, 350, 0),
      headPitch(570, 350, 0)
    ]
  }),
  idleScenario({
    id: "idle_custom_12",
    title: "Head Top",
    description: "Head moves to the top position.",
    pairWith: "idle_custom_11",
    animationType: IDLE_SCENARIO_TYPES.HEAD,
    steps: [
      headPitch(540, 600, 120),
      stop(120)
    ]
  }),
  idleScenario({
    id: "idle_custom_11",
    title: "Head Default",
    description: "Head returns to the default position.",
    animationType: IDLE_SCENARIO_TYPES.HEAD,
    steps: [
      headPitch(570, 600, 120),
      stop(120)
    ]
  }),
  idleScenario({
    id: "idle_custom_10",
    title: "Head Down",
    description: "Move the head down.",
    pairWith: "idle_custom_11",
    animationType: IDLE_SCENARIO_TYPES.HEAD,
    steps: [
      headPitch(600, 600, 120),
      stop(120)
    ]
  }),
  idleScenario({
    id: "idle_shift_right_back_left_front_copy",
    title: "Soft Left Forward Twist With Head tilt",
    description: "Soft left-forward twist with a parallel head tilt.",
    pairWith: "idle_shift_right_back_left_front_copy_copy",
    availability: IDLE_SCENARIO_AVAILABILITY.CONVERSATION_INACTIVE,
    animationType: IDLE_SCENARIO_TYPES.BODY_HEAD,
    steps: [
      headPitch(535, 350, 250, "parallel"),
      move(0.3, -0.5, 500, 350),
      move(-0.3, 0.5, 500, 120),
      headPitch(570, 350, 120, "parallel")
    ]
  }),
  idleScenario({
    id: "idle_shift_right_back_left_front_copy_copy",
    title: "Soft Right Forward Twist with Head tilt",
    description: "Soft right-forward twist with a parallel head tilt.",
    pairWith: "idle_shift_right_back_left_front_copy",
    availability: IDLE_SCENARIO_AVAILABILITY.CONVERSATION_INACTIVE,
    animationType: IDLE_SCENARIO_TYPES.BODY_HEAD,
    steps: [
      headPitch(535, 350, 250, "parallel"),
      move(-0.5, 0.3, 500, 350),
      move(0.5, -0.3, 500, 120),
      headPitch(570, 350, 120, "parallel")
    ]
  }),
  idleScenario({
    id: "idle_shift_right_back_left_front",
    title: "Soft Left Forward Twist",
    description: "Left wheel forward, right wheel backward stronger. Balanced by Soft Right Forward Twist.",
    pairWith: "idle_shift_right_front_left_back",
    steps: [
      move(0.3, -0.5, 325, 70),
      stop(120)
    ]
  }),
  idleScenario({
    id: "idle_shift_right_front_left_back",
    title: "Soft Right Forward Twist",
    description: "Left wheel backward stronger, right wheel forward. Balanced by Soft Left Forward Twist.",
    pairWith: "idle_shift_right_back_left_front",
    steps: [
      move(-0.5, 0.3, 325, 70),
      stop(120)
    ]
  }),
  idleScenario({
    id: "idle_both_front_left_soft",
    title: "Tiny Left Forward Pivot",
    description: "Left wheel forward and right wheel backward with equal strength.",
    pairWith: "idle_custom_6",
    steps: [
      move(0.5, -0.5, 280, 90),
      stop(120)
    ]
  }),
  idleScenario({
    id: "idle_custom_6",
    title: "Tiny Right Forward Pivot",
    description: "Left wheel backward and right wheel forward with equal strength.",
    pairWith: "idle_both_front_left_soft",
    steps: [
      move(-0.5, 0.5, 280, 90),
      stop(120)
    ]
  }),
  idleScenario({
    id: "idle_both_front_tiny",
    title: "Tiny Forward Pulse",
    description: "Both wheels forward for a short alive nudge.",
    pairWith: "idle_custom_7",
    steps: [
      move(0.5, 0.5, 280, 90),
      stop(120)
    ]
  }),
  idleScenario({
    id: "idle_custom_7",
    title: "Tiny Backward Pulse",
    description: "Both wheels backward for a short balancing nudge.",
    pairWith: "idle_both_front_tiny",
    steps: [
      move(-0.5, -0.5, 280, 90),
      stop(120)
    ]
  }),
  idleScenario({
    id: "idle_forward_then_backward",
    title: "Tiny Forward Back",
    description: "Forward pulse, then backward pulse.",
    pairWith: "",
    steps: [
      move(0.5, 0.5, 280, 175),
      move(-0.5, -0.5, 280, 175)
    ]
  }),
  idleScenario({
    id: "idle_custom_8",
    title: "Tiny Forward Back Slow",
    description: "Forward/backward pulse with a longer forward pause.",
    pairWith: "",
    steps: [
      move(0.5, 0.5, 280, 250),
      move(-0.5, -0.5, 280, 120)
    ]
  }),
  idleScenario({
    id: "multi_forward_back",
    title: "Multi Forward Back",
    description: "Forward Back, Forward Back Slow, then Forward Back again.",
    pairWith: "",
    steps: [
      move(0.5, 0.5, 280, 175),
      move(-0.5, -0.5, 280, 175),
      move(0.5, 0.5, 280, 250),
      move(-0.5, -0.5, 280, 120),
      move(0.5, 0.5, 280, 175),
      move(-0.5, -0.5, 280, 175)
    ]
  })
]);

export const IDLE_SCENARIO_ORDER = Object.freeze(IDLE_SCENARIOS.map((scenario) => scenario.id));

export function cloneIdleScenarios() {
  return IDLE_SCENARIOS.map((scenario) => ({
    ...scenario,
    steps: scenario.steps.map((step) => ({ ...step }))
  }));
}

export function getIdleScenarioById(id) {
  return IDLE_SCENARIOS.find((scenario) => scenario.id === id) ?? null;
}

export function normalizeIdleScenarioType(type = IDLE_SCENARIO_TYPES.BODY) {
  return Object.values(IDLE_SCENARIO_TYPES).includes(type) ? type : IDLE_SCENARIO_TYPES.BODY;
}

export function getIdleScenarioChannels(scenario = {}) {
  const steps = Array.isArray(scenario.steps) ? scenario.steps : [];
  const explicitType = normalizeIdleScenarioType(scenario.animationType);
  const stepUsesHead = steps.some((step) => step?.kind === "head_pitch");
  const stepUsesMovement = steps.some((step) => step?.kind === "move");
  const usesHead = stepUsesHead || explicitType === IDLE_SCENARIO_TYPES.HEAD || explicitType === IDLE_SCENARIO_TYPES.BODY_HEAD;
  const usesMovement = stepUsesMovement || explicitType === IDLE_SCENARIO_TYPES.BODY || explicitType === IDLE_SCENARIO_TYPES.BODY_HEAD;
  const effectiveType = usesHead && usesMovement
    ? IDLE_SCENARIO_TYPES.BODY_HEAD
    : usesHead
      ? IDLE_SCENARIO_TYPES.HEAD
      : IDLE_SCENARIO_TYPES.BODY;

  return {
    animationType: explicitType,
    effectiveAnimationType: effectiveType,
    usesHead,
    usesMovement,
    allowOppositeMix: effectiveType !== IDLE_SCENARIO_TYPES.BODY_HEAD
  };
}

function idleScenario({
  id,
  title,
  description,
  pairWith = "",
  animationType = IDLE_SCENARIO_TYPES.BODY,
  availability = IDLE_SCENARIO_AVAILABILITY.ALWAYS,
  steps = []
}) {
  const channels = getIdleScenarioChannels({ animationType, steps });
  return Object.freeze({
    id,
    title,
    description,
    pairWith,
    availability: normalizeIdleScenarioAvailability(availability),
    animationType: channels.animationType,
    effectiveAnimationType: channels.effectiveAnimationType,
    usesHead: channels.usesHead,
    usesMovement: channels.usesMovement,
    allowOppositeMix: channels.allowOppositeMix,
    steps: Object.freeze(steps.map((step) => Object.freeze({ ...step })))
  });
}

export function normalizeIdleScenarioAvailability(availability = IDLE_SCENARIO_AVAILABILITY.ALWAYS) {
  return Object.values(IDLE_SCENARIO_AVAILABILITY).includes(availability)
    ? availability
    : IDLE_SCENARIO_AVAILABILITY.ALWAYS;
}

function move(left, right, durationMs, pauseMs) {
  return {
    kind: "move",
    left,
    right,
    durationMs,
    pauseMs
  };
}

function stop(pauseMs) {
  return {
    kind: "stop",
    left: 0,
    right: 0,
    durationMs: 0,
    pauseMs
  };
}

function headPitch(pulse, durationMs, pauseMs, mode = "sequence", easing = "ease_in_out_cubic") {
  return {
    kind: "head_pitch",
    pulse,
    durationMs,
    pauseMs,
    mode,
    easing
  };
}
