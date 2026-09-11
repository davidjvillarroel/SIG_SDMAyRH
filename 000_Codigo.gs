function doGet() {

  return HtmlService
    .createTemplateFromFile("Index")
    .evaluate()
    .setTitle("SIG DEMO")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);

}