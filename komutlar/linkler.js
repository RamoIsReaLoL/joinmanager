const { EmbedBuilder, ActionRowBuilder, ButtonBuilder} = require("discord.js");
module.exports = {
    name: "linkler",
    description: 'Botun Linklerine Bakarsınız',
    type: 1,
    options: [],
    run: async (client, interaction) => {
        console.log(`${interaction.user.username} Adlı kişi komut kullandı`)

                  const row = new ActionRowBuilder()
    .addComponents(
        new ButtonBuilder()
        .setLabel(`Davet Linki!`)
        .setStyle(5)
        .setURL(`https://discord.com/api/oauth2/authorize?client_id=${client.user.id}&permissions=8&scope=applications.commands%20bot`),
        new ButtonBuilder()
        .setLabel('Destek Sunucusu!')
        .setStyle(5)
    .setURL("https://discord.gg/cATXzjd66H"),
        new ButtonBuilder()
        .setLabel('Oy linki!')
        .setStyle(5)
    .setURL("https://top.gg/bot/988137460091482233"),
    )
    let invite = new EmbedBuilder()
       .setTitle(`${client.user.username} Botun linkleri`, client.user.avatarURL())
  
  
    .setDescription(`${client.user.username} botumuzu sunucunuza şimdi davet edin ve gelişmiş özelliklerinin tadını çıkartın!`)
    .setColor(0xFFD700)
    .setTimestamp()
    .setFooter({text:`${interaction.user.tag} Tarafından istendi`, iconURL:interaction.user.displayAvatarURL()}) 
    interaction.reply({ embeds: [invite], components: [row]});
 
 }
};