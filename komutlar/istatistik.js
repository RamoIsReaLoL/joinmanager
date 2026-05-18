const { Discord, ActionRowBuilder, EmbedBuilder, ButtonBuilder } = require('discord.js') // version: 14.2.0
const moment = require("moment") // version: 2.29.4
const os = require('os') // Yüklemenize Gerek Yok
const osutils = require('os-utils') // version: 0.0.14
require("moment-duration-format") // version: 2.3.2

module.exports = {
    name: 'istatistik',
    description: 'Botun İstatistiğine Bakarsınız',
    type: 1,
    options: [],
    run: async (client, interaction) => {
        console.log(`${interaction.user.username} Adlı kişi komut kullandı`)

        const verimodül = 'mongoose' // Örnek: quick.db
        var { version } = require('../package.json')
        const djsv = "14.3.0";
        const duration = moment.duration(client.uptime).format(" D [Gün] H [Saat] m [Dakika] s [Saniye]")
        osutils.cpuUsage(function(v) {

            const embed = new EmbedBuilder()
            .setDescription(`:bar_chart: **Bot Bilgi**`)
            .setThumbnail(client.user.displayAvatarURL())
            .addFields([
                { name: ':earth_americas: | Bilgiler', value: `\n Sunucu Sayısı: **${client.guilds.cache.size}** \n Kullanıcı Sayısı: **${client.guilds.cache.reduce((a, b) => a + b.memberCount, 0).toLocaleString()}** \n Kanal Sayısı: **${client.channels.cache.size}** \n Ping: **${client.ws.ping}ms** \n Uptime: **${duration}** `, inline: true},
                { name: ':cd: | Sürümler', value: `\n Discord.js Sürümü: **${djsv}** \n Node.js Sürümü: **${process.version}** \n Veri Kaydı: **${verimodül}** \n Version: **${version}** \n Bulunan Komut Sayısı: **${client.commands.size}**`, inline: true},
                { name: ':compass: | Sistem', value: `CPU: **${os.cpus().map(i => `${i.model}`)[0]}** \n CPU Kullanımı: **${(v * 100).toString().split(".")[0] + "." + (v * 100).toString().split(".")[1].split('')[0] + (v * 100).toString().split(".")[1].split('')[1]}%** \n Ram Kullanımı: **${(process.memoryUsage().heapUsed / 2024 / 2024).toFixed(2)} / 1024MB** \n İşletim Sistemi: **${os.platform()}** \n Bit: **${os.arch()}**`},
                { name: ':comet: | Diğer Bilgiler', value: `:green_circle: DBL Durumu: **Onaylı** \n:red_circle: Onay Durumu: **Onaysız** \n:green_circle: Database Durumu: **Çalışıyor**`}
            ])
            .setColor('Purple')
            return interaction.reply({ embeds: [embed] })

        })
    
 }
};