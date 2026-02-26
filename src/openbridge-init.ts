// Prevent duplicate custom element registration by patching the define method
const originalDefine = customElements.define;

customElements.define = function(name: string, constructor: CustomElementConstructor, options?: ElementDefinitionOptions) {
  if (!customElements.get(name)) {
    originalDefine.call(customElements, name, constructor, options);
  }
};

export {};
