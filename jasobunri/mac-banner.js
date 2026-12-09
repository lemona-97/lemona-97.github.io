const params = new URLSearchParams(location.search);

if (params.has("app") || params.has("preview")) {
  window.ADVIVERSE_MAX_AC = 0;
  window.ADVIVERSE_APP = { bundle: "com.UZULIKE.stopDivideCharacter", platform: "macos" };

  const ad = document.createElement("script");
  ad.src = "https://serve.adviverse.com/sdk.js";
  ad.async = true;
  ad.crossOrigin = "anonymous";
  ad.dataset.tag = params.has("preview") ? "tk_test" : "tk_7d89721dfe9c801a00";
  document.querySelector("#adviverse-slot").append(ad);
}
