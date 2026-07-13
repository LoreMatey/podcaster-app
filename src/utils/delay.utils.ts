export const demoSettingsStore = {
  isDelayEnabled: false,
};

export const waitForRouteTransition = async (ms = 900) => {
  if (demoSettingsStore.isDelayEnabled) {
    await new Promise((resolve) => setTimeout(resolve, ms));
  }
};
