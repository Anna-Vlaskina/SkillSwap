import { Meta, StoryFn } from '@storybook/react';
import AllSkillsDropDown from './allSkills';

export default {
  title: 'Components/allSkillsDropDown',
  component: AllSkillsDropDown,
} as Meta<typeof AllSkillsDropDown>;

const Template: StoryFn<typeof AllSkillsDropDown> = () => <AllSkillsDropDown />;

export const DropDown = Template.bind({});
