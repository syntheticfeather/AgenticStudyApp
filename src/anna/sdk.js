// Anna SDK singleton — real SDK only, no fallback
let instance = null;

export async function getAnna() {
  if (!instance) {
    const { AnnaAppRuntime } = await import('/static/anna-apps/_sdk/0.1.0/index.js');
    instance = await AnnaAppRuntime.connect();
  }
  return instance;
}
