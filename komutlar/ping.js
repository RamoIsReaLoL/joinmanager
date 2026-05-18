const { Discord, EmbedBuilder, ActionRowBuilder, ButtonBuilder} = require("discord.js");
module.exports = {
    name: 'ping',
    description: 'Botun Pingine Bakarsınız',
    type: 1,
    options: [],
    run: async (client, interaction) => {
        console.log(`${interaction.user.username} Adlı kişi komut kullandı`)

   const button = new ActionRowBuilder()
        .addComponents(
            new ButtonBuilder()
            .setLabel('Yenile!')
            .setStyle(1)
            .setCustomId('ping-yenile')
        )

       const embed = new EmbedBuilder()
            .setTitle('JoinManager+ Bot Ping Değerleri')
           .addFields([
                 	{ name: 'Ping', value: `${client.ws.ping} ms`},
                    { name: 'Mesaj Pingi', value: `${(Date.now() - interaction.createdAt)} ms` },
                             ])
            .setColor('Gold')

      
      await interaction.reply({ embeds: [embed], components: [button] })
    
 }
};