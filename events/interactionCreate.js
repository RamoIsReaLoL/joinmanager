const { InteractionType, Discord, EmbedBuilder, ButtonBuilder, ActionRowBuilder } = require("discord.js")
const db = require("quick.db")
const ms = require("ms")
const moment = require("moment") // version: 2.29.4
const os = require('os') // Yüklemenize Gerek Yok
const osutils = require('os-utils') // version: 0.0.14
require("moment-duration-format") // version: 2.3.2


module.exports = (client, interaction) => {

    if (interaction.type !== InteractionType.ApplicationCommand && interaction.isUserContextMenuCommand()) return;
    const command = client.commands.get(interaction.commandName);

         if (interaction.isButton()) {

        if (interaction.customId === 'ping-yenile') {

            const embed = new EmbedBuilder()
            .setTitle('JoinManager+ Bot Ping Değerleri')
               .addFields([
                 	{ name: 'Ping', value: `${client.ws.ping} ms`},
                    { name: 'Mesaj Pingi', value: `${(Date.now() - interaction.createdAt)} ms` },
                             ])
          
            .setColor('Gold')
            interaction.update({ embeds: [embed] })

                            }
       if (interaction.customId === 'etkinlik') {
        let member = interaction.member
          member.roles.add("993923594130301039");
          interaction.reply({ content: `<@&993923594130301039> rolünü üzerinizden başarıyla verdim!`, ephemeral: true });
       }

    }
     

    if (interaction.type == InteractionType.ModalSubmit) {

        if (interaction.customId === 'oneri-modal') {

            const oneri = interaction.fields.getTextInputValue('oneri')
	
        interaction.reply("Öneriniz Başarı İle İletildi!")

            const embed = new EmbedBuilder()
            .setTitle(`${interaction.user.tag} Bir Öneri Yolladı`)
              .setDescription(oneri)
            .setColor('Gold')
 
           client.channels.cache.get("1011356471667200071").send({ embeds: [embed] })
        }
        if (interaction.customId === 'eval-modal') {
            if (interaction.user.id !== "881986210191523920") return interaction.reply("Sahibime özel komut!");
            try {
              db.set("eval", Date.now())
              var time = ms(Date.now() - db.get("eval"), { long: true })
              var code = interaction.fields.getTextInputValue('eval')
              var evaled = eval(code);
              if (typeof evaled !== "string") evaled = require("util").inspect(evaled);
              if (code.substr(0, 12) === "console.log(" && code.substr(code.length - 1, code.length) === ")") var coded = 1
              else var coded = clean(evaled)
                let embed = new EmbedBuilder()
                
          .addFields([
          { name: "Kod uzunluğu", value:  "```js\n" + code.length + "```", inline: true },
          { name: "Çıktı uzunluğu", value:  "```js\n" + clean(evaled).length + "```", inline: true },
          { name: "Çalıştırma süresi", value:  "```js\n" + time + "```", inline: true },
          ])
                
                
                if ("**Çıktı**\n```js\n" + coded + "```".length >= 2031) embed.setDescription("**Çıktı**\n```js\n" + coded + "```".substr(0, 2030) + "```...");
                else embed.setDescription("**Çıktı**\n```js\n" + coded + "```");
                  db.delete("eval")
              return interaction.reply({ embeds: [embed]});
            } catch (err) {
              db.set("eval", Date.now())
              var time = ms(Date.now() - db.get("eval"), { long: true })
              let embed = new EmbedBuilder()
                
          .addFields([
          { name: "Kod uzunluğu", value:  "```js\n" + code.length + "```", inline: true },
          { name: "Çıktı uzunluğu", value:  "```js\n" + clean(err).toString().length + "```", inline: true },
          { name: "Çalıştırma süresi", value:  "```js\n" + time + "```", inline: true },
          ])
                
                
              if ("**Hata**\n```js\n" + clean(err) + "```".length >= 2031) embed.setDescription("**Hata**\n```js\n" + clean(err) + "```".substr(0, 2030) + "```...");
              else embed.setDescription("**Hata**\n```js\n" + clean(err) + "```");
              db.delete("eval")
              return interaction.reply({ embeds: [embed]});
            }
            function clean(text) {
              if (typeof text === "string")
                return text
                  .replace(/`/g, "`" + String.fromCharCode(8203))
                  .replace(/@/g, "@" + String.fromCharCode(8203));
              else return text;
            }   
        }
      }
  

if (command) command.run(client, interaction);
};