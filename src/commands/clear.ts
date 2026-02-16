import { SlashCommandBuilder } from 'discord.js';
import {
  CommandInteraction,
  PermissionFlagsBits,
  MessageFlags,
  TextChannel,
} from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('clear')
  .setDescription('Delete messages from this channel')
  .addIntegerOption(option =>
    option
      .setName('amount')
      .setDescription('Amount (1–100)')
      .setRequired(true)
      .setMinValue(1)
      .setMaxValue(100)
  )
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages); // 🔥 auto permission check

export async function execute(interaction: CommandInteraction) {
  if (!interaction.isChatInputCommand()) return;

  if (!interaction.guild) {
    return interaction.reply({
      content: '❌ Server only command.',
      flags: MessageFlags.Ephemeral,
    });
  }

  const amount = interaction.options.getInteger('amount', true);

  const channel = interaction.channel;

  if (!channel || channel.isDMBased()) {
    return interaction.reply({
      content: '❌ Must be used in a text channel.',
      flags: MessageFlags.Ephemeral,
    });
  }

  // ensure it's a text channel
  if (!(channel instanceof TextChannel)) {
    return interaction.reply({
      content: '❌ Use in a standard text channel.',
      flags: MessageFlags.Ephemeral,
    });
  }

  // bot permission check
  if (!interaction.guild.members.me?.permissions.has(PermissionFlagsBits.ManageMessages)) {
    return interaction.reply({
      content: '❌ I need Manage Messages permission.',
      flags: MessageFlags.Ephemeral,
    });
  }

  await interaction.deferReply({ flags: MessageFlags.Ephemeral });

  try {
    const deleted = await channel.bulkDelete(amount, true);

    await interaction.editReply(
      `✅ Deleted ${deleted.size} message${deleted.size !== 1 ? 's' : ''}.`
    );
  } catch (err: any) {
    console.error(err);

    if (err.code === 50034) {
      await interaction.editReply('❌ Messages older than 14 days cannot be deleted.');
    } else {
      await interaction.editReply('❌ Failed to delete messages.');
    }
  }
}
