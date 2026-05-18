
module.exports = {
    name: 'resim-oluştur',
    description: 'resim oluşturursunuz.',
    type: 1,
    options: [{
      name: 'yazı',
      description: "yazınızı yazınız.",
      type: 3, 
      required: true,
    }],
    run: async (client, interaction) => {
      console.log(`${interaction.user.username} Adlı kişi komut kullandı`)

       const image = interaction.options.getString("yazı")
       interaction.reply("> Resminiz Oluşturuluyor Lütfen Bekleyin...")
       const axios = require('axios').default;

       axios({
    
        method: 'get',
        url: `https://api.cleawery.net/image-create/v1?prompt=${image}&style=1&resolution=high&key=USER-881986210191523920-za814`
      
   })
  .then(function (response) {
         console.log(`çıktı: ${response.data.image}`)
         interaction.deleteReply()
        interaction.channel.send(`${response.data.image}`)
    })
      
 }
};
