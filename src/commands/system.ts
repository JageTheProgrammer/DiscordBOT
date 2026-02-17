import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags } from 'discord.js';
import os from 'os';
import si from 'systeminformation';

export const data = new SlashCommandBuilder()
    .setName('system')
    .setDescription('Get system information (owner only)');

export async function execute(interaction: CommandInteraction) {
    if (interaction.user.id !== process.env.OWNER_ID) {
        return interaction.reply({ 
            content: '❌ Only the bot owner can use this command.', 
            flags: MessageFlags.Ephemeral 
        });
    }

    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    try {
        const cpu = await si.cpu();
        const mem = await si.mem();
        const disk = await si.fsSize();
        const network = await si.networkStats();
        const osInfo = await si.osInfo();

        const embed = new EmbedBuilder()
            .setTitle('🖥️ System Information')
            .setColor(0x5865F2)
            .addFields(
                {
                    name: '💻 Operating System',
                    value: [
                        `**Platform:** ${osInfo.platform}`,
                        `**Distro:** ${osInfo.distro}`,
                        `**Release:** ${osInfo.release}`,
                        `**Kernel:** ${osInfo.kernel}`,
                        `**Hostname:** ${os.hostname()}`
                    ].join('\n'),
                    inline: false
                },
                {
                    name: '⚙️ CPU',
                    value: [
                        `**Model:** ${cpu.manufacturer} ${cpu.brand}`,
                        `**Cores:** ${cpu.cores} (${cpu.physicalCores} physical)`,
                        `**Speed:** ${cpu.speed} GHz`,
                        `**Load:** ${(await si.currentLoad()).currentLoad.toFixed(1)}%`
                    ].join('\n'),
                    inline: true
                },
                {
                    name: '🧠 Memory',
                    value: [
                        `**Total:** ${(mem.total / 1024 / 1024 / 1024).toFixed(2)} GB`,
                        `**Used:** ${(mem.used / 1024 / 1024 / 1024).toFixed(2)} GB`,
                        `**Free:** ${(mem.free / 1024 / 1024 / 1024).toFixed(2)} GB`,
                        `**Usage:** ${((mem.used / mem.total) * 100).toFixed(1)}%`
                    ].join('\n'),
                    inline: true
                },
                {
                    name: '💾 Disk',
                    value: disk.map(d => 
                        `**${d.mount}:** ${(d.used / 1024 / 1024 / 1024).toFixed(1)}/${(d.size / 1024 / 1024 / 1024).toFixed(1)} GB (${d.use}%)`
                    ).join('\n') || 'No disk info',
                    inline: false
                },
                {
                    name: '🌐 Network',
                    value: network.map((n: any) => 
                        `**${n.interface}:** ⬇️ ${(n.rx_bytes / 1024 / 1024).toFixed(2)} MB | ⬆️ ${(n.tx_bytes / 1024 / 1024).toFixed(2)} MB`
                    ).join('\n') || 'No network info',
                    inline: false
                },
                {
                    name: '⏱️ Uptime',
                    value: formatUptime(os.uptime()),
                    inline: true
                },
                {
                    name: '📦 Node.js',
                    value: process.version,
                    inline: true
                }
            )
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch (error) {
        await interaction.editReply(`❌ Error getting system info: \`${error}\``);
    }
}

function formatUptime(seconds: number): string {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    return `${days}d ${hours}h ${minutes}m ${secs}s`;
}