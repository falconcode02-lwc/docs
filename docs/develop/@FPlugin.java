@FPlugin
public class TelegramMessagePlugin extends Function {

    @useplugin
    @useapi
    @run 
    public FunctionResponse invoke(FRequest req) { 
      InputMap mp = req.getPluginProps();
      Vault vault =  this.getVault(mp);
      String val = this.state.get("hello", String.class);

      @println("hello world.");
      
      Map<String, String> headers = new HashMap<>(); 
      headers.put("Content-Type", "application/json");

      Map<String, String> info = new HashMap<>(); 
      info.put("chat_id",vault.getValue("chat_id"));
      info.put("text",mp.get("text").toString());
      info.put("parse_mode", "HTML");
      

      String msgapi = "https://api.telegram.org/"+ vault.getValue("access_token") +"/sendMessage";
     
      
      String at = api.call(msgapi, "POST" ,info, headers);
      
      @println(at);
      
      @new FunctionResponse c;
      c.setStatus(FunctionStatus.SUCCESS);
      c.setMessage("Successfully complete");
      return c;
    }


 

  @onload
  void init() {
      @new PluginDto plugin;
      plugin.setVersion("1.0.7");
      plugin.setPluginName("Telegram");
      plugin.setPluginDesc("Send Message to Telegram this will change this is change for the plugin");
      plugin.setPluginAuthor("Pratik Naik");
      plugin.setPluginDocument("You may be using [Markdown Live Preview](https://markdownlivepreview.com/).");
      plugin.setIcon("data:image/png;base64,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");
      plugin.setProps({"title":"Untitled Form","description":"","height":"100%","width":"100%","submitUrl":"","successMessage":"Form submitted successfully!","errorMessage":"Failed to submit form. Please try again.","submitButtonLabel":"Submit","resetButtonLabel":"Reset","showResetButton":true,"showSubmitButton":true,"fields":[{"id":"text","type":"codeeditor","label":"Text Messge","placeholder":"Enter code editor","required":true,"icon":"code","defaultVisible":true,"defaultEnabled":true,"language":"javascript"}]});
    plugin.setSecrets({"title":"Untitled Form","description":"","height":"100%","width":"100%","submitUrl":"","successMessage":"Form submitted successfully!","errorMessage":"Failed to submit form. Please try again.","submitButtonLabel":"Submit","resetButtonLabel":"Reset","showResetButton":true,"showSubmitButton":true,"fields":[{"id":"access_token","type":"password","label":"Access Token","placeholder":"Enter access token","required":true,"icon":"lock","defaultVisible":true,"defaultEnabled":true},{"id":"chat_id","type":"password","label":"Chat ID","placeholder":"Enter Chat Id","required":true,"icon":"lock","defaultVisible":true,"defaultEnabled":true}]});

      pluginService.register(plugin);
  }




}