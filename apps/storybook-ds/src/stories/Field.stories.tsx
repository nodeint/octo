import type { Meta, StoryObj } from '@storybook/react-vite';
import { Action } from '@workspace/ds/action';
import { Field, FieldChoiceCard, FieldContent, FieldDescription, FieldError, FieldGroup, FieldHeader, FieldLabel, FieldSeparator, FieldSet, FieldSetDescription, FieldSetHeader, FieldSetTitle, FieldTitle } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';
import { Label } from '@workspace/ds/label';
import { RadioGroup, RadioGroupItem } from '@workspace/ds/radio-group';
import { Stack } from '@workspace/ds/stack';
import { expect, userEvent } from 'storybook/test';

import { Framed } from '../support/matrix';


const ORIENTATIONS = ['vertical', 'horizontal', 'responsive'] as const;
const LEGEND_VARIANTS = ['legend', 'label'] as const;

const PLANS = [
  { value: 'plus', title: 'Plus', description: 'For individuals and small teams.' },
  { value: 'pro', title: 'Pro', description: 'For growing businesses.' },
  { value: 'enterprise', title: 'Enterprise', description: 'For large teams and enterprises.' },
] as const;

const meta = {
  title: 'Components/Field',
  component: Field,
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'inline-radio',
      options: ORIENTATIONS,
      description:
        'How the label and the control sit. `responsive` is a column until its FieldGroup is 28rem wide, then a row. Default `vertical`.',
    },
    gap: {
      control: 'select',
      options: ['xxs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'],
      description: 'The space between the label, the control and the description. Default `sm`.',
    },
    children: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component:
          'The layout of one form control with its label, description and error. Group fields with FieldSet (a titled '
          + 'group, rendered as a `fieldset`) and FieldGroup (a plain column of fields). Use Label alone for a control '
          + 'that is not part of a form.',
      },
    },
  },
} satisfies Meta<typeof Field>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { orientation: 'vertical' },
  parameters: {
    docs: { description: { story: 'A label, a control and a description. Use the controls to change the orientation.' } },
  },
  render: (args) => (
    <Field {...args}>
      <FieldLabel htmlFor="field-demo-name">Name</FieldLabel>
      <Input id="field-demo-name" placeholder="Evil Rabbit" />
      <FieldDescription>Your full name, as it appears on the card.</FieldDescription>
    </Field>
  ),
};

export const HorizontalLayout: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        story: 'A horizontal field puts the control beside its text. Wrap the label, description and error in '
          + 'FieldContent so they stay together in one column.',
      },
    },
  },
  render: () => (
    <FieldGroup gap="lg">
      <Framed caption="Label only">
        <Field orientation="horizontal">
          <FieldLabel htmlFor="field-horizontal-label">Name</FieldLabel>
          <Input id="field-horizontal-label" placeholder="Evil Rabbit" />
        </Field>
      </Framed>
      <Framed caption="With description">
        <Field orientation="horizontal">
          <FieldHeader>
            <FieldLabel htmlFor="field-horizontal-description">Name</FieldLabel>
            <FieldDescription>Provide your full name for identification.</FieldDescription>
          </FieldHeader>
          <Input id="field-horizontal-description" placeholder="Evil Rabbit" />
        </Field>
      </Framed>
      <Framed caption="With error">
        <Field orientation="horizontal" invalid>
          <FieldContent>
            <FieldHeader>
              <FieldLabel htmlFor="field-horizontal-error">Email</FieldLabel>
              <FieldDescription>We only use it to send receipts.</FieldDescription>
            </FieldHeader>
            <FieldError>Enter a valid email address.</FieldError>
          </FieldContent>
          <Input id="field-horizontal-error" type="email" defaultValue="not-an-email" />
        </Field>
      </Framed>
    </FieldGroup>
  ),
};

export const ResponsiveLayout: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        story: 'In a group at least 28rem wide, a responsive field puts the label and description beside the control.',
      },
    },
  },
  render: () => (
    <FieldGroup>
      <Field orientation="responsive">
        <FieldHeader>
          <FieldLabel htmlFor="field-responsive-name">Name</FieldLabel>
          <FieldDescription>Provide your full name for identification.</FieldDescription>
        </FieldHeader>
        <Input id="field-responsive-name" placeholder="Evil Rabbit" />
      </Field>
      <FieldSeparator />
      <Field orientation="responsive">
        <FieldHeader>
          <FieldLabel htmlFor="field-responsive-email">Email</FieldLabel>
          <FieldDescription>We only use it to send receipts.</FieldDescription>
        </FieldHeader>
        <Input id="field-responsive-email" type="email" placeholder="m@example.com" />
      </Field>
    </FieldGroup>
  ),
};

export const Descriptions: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A description sits under the control, under the label when both are wrapped in FieldContent, '
          + 'or under a legend.',
      },
    },
  },
  render: () => (
    <FieldGroup gap="lg">
      <Framed caption="Under the control">
        <Field>
          <FieldLabel htmlFor="field-description-below">Username</FieldLabel>
          <Input id="field-description-below" placeholder="Max Leiter" />
          <FieldDescription>Choose a unique username for your account.</FieldDescription>
        </Field>
      </Framed>
      <Framed caption="Under the label, in FieldContent">
        <Field>
          <FieldHeader>
            <FieldLabel htmlFor="field-description-above">Password</FieldLabel>
            <FieldDescription>Must be at least 8 characters long.</FieldDescription>
          </FieldHeader>
          <Input id="field-description-above" type="password" placeholder="••••••••" />
        </Field>
      </Framed>
      <Framed caption="Under a legend">
        <FieldSet>
          <FieldSetHeader>
            <FieldSetTitle>Address</FieldSetTitle>
            <FieldSetDescription>We need it to deliver your order.</FieldSetDescription>
          </FieldSetHeader>
        </FieldSet>
      </Framed>
    </FieldGroup>
  ),
};

export const Legends: Story = {
  parameters: {
    docs: { description: { story: 'The two legend variants of a FieldSet: `legend` for a section, `label` for a smaller group.' } },
  },
  render: () => (
    <FieldGroup gap="lg">
      {LEGEND_VARIANTS.map((variant) => (
        <Framed key={variant} caption={variant}>
          <FieldSet>
            <FieldSetHeader>
              <FieldSetTitle variant={variant}>Notifications</FieldSetTitle>
              <FieldSetDescription>Choose how we reach you.</FieldSetDescription>
            </FieldSetHeader>
          </FieldSet>
        </Framed>
      ))}
    </FieldGroup>
  ),
};

export const Titles: Story = {
  parameters: {
    docs: {
      description: {
        story: 'FieldLabel is a `label` that focuses its control. FieldTitle is plain text, for a field whose '
          + 'control is already labelled, such as a choice card.',
      },
    },
  },
  render: () => (
    <FieldGroup gap="lg">
      <Framed caption="FieldLabel">
        <Field>
          <FieldLabel htmlFor="field-title-label">Price</FieldLabel>
          <Input id="field-title-label" placeholder="200" />
        </Field>
      </Framed>
      <Framed caption="FieldTitle">
        <Field>
          <FieldTitle>Price</FieldTitle>
          <Input aria-label="Price" placeholder="200" />
        </Field>
      </Framed>
    </FieldGroup>
  ),
};

export const States: Story = {
  parameters: {
    docs: { description: { story: 'A field at rest, disabled and invalid. Set `disabled` or `invalid` on the Field; its controls and label follow.' } },
  },
  render: () => (
    <FieldGroup gap="lg">
      <Framed caption="Rest">
        <Field>
          <FieldLabel htmlFor="field-state-rest">Email</FieldLabel>
          <Input id="field-state-rest" type="email" defaultValue="m@example.com" />
          <FieldDescription>Enter the email for your account.</FieldDescription>
        </Field>
      </Framed>
      <Framed caption="Disabled">
        <Field disabled>
          <FieldLabel htmlFor="field-state-disabled">Email</FieldLabel>
          <Input id="field-state-disabled" type="email" defaultValue="m@example.com" />
          <FieldDescription>Enter the email for your account.</FieldDescription>
        </Field>
      </Framed>
      <Framed caption="Invalid">
        <Field invalid>
          <FieldLabel htmlFor="field-state-invalid">Email</FieldLabel>
          <Input id="field-state-invalid" type="email" defaultValue="not-an-email" />
          <FieldDescription>Enter the email for your account.</FieldDescription>
          <FieldError>Enter a valid email address.</FieldError>
        </Field>
      </Framed>
    </FieldGroup>
  ),
};

export const Errors: Story = {
  parameters: {
    docs: {
      description: {
        story: 'FieldError takes children or an `errors` list. One message is text, several are a list, '
          + 'duplicates collapse, and an empty list renders nothing.',
      },
    },
  },
  render: () => (
    <FieldGroup gap="lg">
      <Framed caption="Children">
        <Field invalid><FieldError>Custom message.</FieldError></Field>
      </Framed>
      <Framed caption="One error">
        <Field invalid><FieldError errors={[{ message: 'This field is required.' }]} /></Field>
      </Framed>
      <Framed caption="Several errors">
        <Field invalid><FieldError errors={[{ message: 'Too short.' }, { message: 'Needs a number.' }]} /></Field>
      </Framed>
      <Framed caption="Duplicate errors collapse">
        <Field invalid><FieldError errors={[{ message: 'This field is required.' }, { message: 'This field is required.' }]} /></Field>
      </Framed>
      <Framed caption="Empty list renders nothing">
        <Field invalid><FieldError errors={[]} /></Field>
      </Framed>
    </FieldGroup>
  ),
};

export const Separators: Story = {
  parameters: {
    docs: { description: { story: 'FieldSeparator is a rule between fields, with optional text centered on it.' } },
  },
  render: () => (
    <FieldGroup>
      <Framed caption="Plain">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="field-separator-first">First name</FieldLabel>
            <Input id="field-separator-first" />
          </Field>
          <FieldSeparator />
          <Field>
            <FieldLabel htmlFor="field-separator-last">Last name</FieldLabel>
            <Input id="field-separator-last" />
          </Field>
        </FieldGroup>
      </Framed>
      <Framed caption="With text">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="field-separator-email">Email</FieldLabel>
            <Input id="field-separator-email" type="email" placeholder="m@example.com" />
          </Field>
          <FieldSeparator>Or continue with</FieldSeparator>
          <Action variant="outline">Continue with GitHub</Action>
        </FieldGroup>
      </Framed>
    </FieldGroup>
  ),
};

export const LongSeparatorText: Story = {
  parameters: {
    storyWidth: 'sm',
    docs: { description: { story: 'Separator text wraps instead of overflowing, and the rules keep to either side of it.' } },
  },
  render: () => (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="field-separator-long">Email</FieldLabel>
        <Input id="field-separator-long" type="email" />
      </Field>
      <FieldSeparator>Or continue with one of the providers below</FieldSeparator>
      <Action variant="outline">Continue with GitHub</Action>
    </FieldGroup>
  ),
};

export const Controls: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A horizontal field pairs a label with a checkbox or radio. FieldContent holds a label and its '
          + 'description, and the control keeps its place beside them.',
      },
    },
  },
  render: () => (
    <FieldGroup gap="lg">
      <Framed caption="Checkbox beside a label">
        <Field orientation="horizontal">
          <input id="field-control-terms" type="checkbox" defaultChecked />
          <FieldLabel htmlFor="field-control-terms">Accept terms and conditions</FieldLabel>
        </Field>
      </Framed>
      <Framed caption="Checkbox with a description">
        <Field orientation="horizontal">
          <input id="field-control-sync" type="checkbox" defaultChecked />
          <FieldHeader>
            <FieldLabel htmlFor="field-control-sync">Sync folders</FieldLabel>
            <FieldDescription>Your folders are synced with cloud storage.</FieldDescription>
          </FieldHeader>
        </Field>
      </Framed>
      <Framed caption="Control after the content">
        <Field orientation="horizontal">
          <FieldHeader>
            <FieldLabel htmlFor="field-control-mfa">Multi-factor authentication</FieldLabel>
            <FieldDescription>Use a one-time code sent to your email.</FieldDescription>
          </FieldHeader>
          <input id="field-control-mfa" type="checkbox" />
        </Field>
      </Framed>
    </FieldGroup>
  ),
};

export const ChoiceCards: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A FieldChoiceCard wraps a whole Field in one label and shows it as a bordered card; the checked one takes the primary paint.',
      },
    },
  },
  render: () => (
    <FieldSet>
      <FieldSetHeader>
        <FieldSetTitle variant="label">Plan</FieldSetTitle>
        <FieldSetDescription>Select the plan for your team.</FieldSetDescription>
      </FieldSetHeader>
      <RadioGroup defaultValue="plus">
        {PLANS.map((plan) => (
          <FieldChoiceCard key={plan.value} htmlFor={`field-plan-${plan.value}`}>
            <Field orientation="horizontal">
              <FieldHeader>
                <FieldTitle>{plan.title}</FieldTitle>
                <FieldDescription>{plan.description}</FieldDescription>
              </FieldHeader>
              <RadioGroupItem value={plan.value} id={`field-plan-${plan.value}`} />
            </Field>
          </FieldChoiceCard>
        ))}
      </RadioGroup>
    </FieldSet>
  ),
};

export const Grouping: Story = {
  parameters: {
    docs: {
      description: {
        story: 'FieldGroup stacks fields and sets the width a responsive field reads. FieldSet nests inside it '
          + 'to title a part of the form.',
      },
    },
  },
  render: () => (
    <FieldGroup>
      <FieldSet>
        <FieldSetHeader>
          <FieldSetTitle>Address Information</FieldSetTitle>
          <FieldSetDescription>We need your address to deliver your order.</FieldSetDescription>
        </FieldSetHeader>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="field-group-street">Street Address</FieldLabel>
            <Input id="field-group-street" placeholder="123 Main St" />
          </Field>
          <Stack orientation="horizontal" gap="md">
            <Field>
              <FieldLabel htmlFor="field-group-city">City</FieldLabel>
              <Input id="field-group-city" placeholder="New York" />
            </Field>
            <Field>
              <FieldLabel htmlFor="field-group-zip">Postal Code</FieldLabel>
              <Input id="field-group-zip" placeholder="90502" />
            </Field>
          </Stack>
        </FieldGroup>
      </FieldSet>
    </FieldGroup>
  ),
};

export const Composition: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'A complete form: sets, groups, descriptions, a separator and a row of actions.' } },
  },
  render: () => (
    <form>
      <FieldGroup>
        <FieldSet>
          <FieldSetHeader>
            <FieldSetTitle>Payment Method</FieldSetTitle>
            <FieldSetDescription>All transactions are secure and encrypted.</FieldSetDescription>
          </FieldSetHeader>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="field-form-name">Name on Card</FieldLabel>
              <Input id="field-form-name" placeholder="Evil Rabbit" required />
            </Field>
            <Field>
              <FieldLabel htmlFor="field-form-number">Card Number</FieldLabel>
              <Input id="field-form-number" placeholder="1234 5678 9012 3456" required />
              <FieldDescription>Enter your 16-digit card number.</FieldDescription>
            </Field>
          </FieldGroup>
        </FieldSet>
        <FieldSeparator />
        <FieldSet>
          <FieldSetHeader>
            <FieldSetTitle>Billing Address</FieldSetTitle>
            <FieldSetDescription>The billing address associated with your payment method.</FieldSetDescription>
          </FieldSetHeader>
          <Field orientation="horizontal">
            <input id="field-form-same" type="checkbox" defaultChecked />
            <FieldLabel htmlFor="field-form-same">Same as shipping address</FieldLabel>
          </Field>
        </FieldSet>
        <Field orientation="horizontal">
          <Action type="submit">Submit</Action>
          <Action type="button" variant="outline">Cancel</Action>
        </Field>
      </FieldGroup>
    </form>
  ),
};

export const LongContent: Story = {
  parameters: {
    storyWidth: 'sm',
    docs: { description: { story: 'Long labels and descriptions wrap inside the field instead of overflowing it.' } },
  },
  render: () => (
    <Field>
      <FieldLabel htmlFor="field-long">A label that is long enough to wrap onto a second line</FieldLabel>
      <Input id="field-long" />
      <FieldDescription>
        A description that runs over several lines, so you can see how the text wraps and how far it sits from the
        control above it.
      </FieldDescription>
      <FieldError>An error message that is also long enough to wrap onto another line.</FieldError>
    </Field>
  ),
};

export const LabelAlone: Story = {
  parameters: {
    docs: { description: { story: 'Label outside a Field, next to a native checkbox. Use it when there is no description or error.' } },
  },
  render: () => (
    <Stack orientation="horizontal">
      <input id="field-label-terms" type="checkbox" />
      <Label htmlFor="field-label-terms">Accept terms and conditions</Label>
    </Stack>
  ),
};

export const Rtl: Story = {
  parameters: {
    docs: { description: { story: 'The label, description and error follow the inline direction.' } },
  },
  render: () => (
    <Field dir="rtl" invalid>
      <FieldLabel htmlFor="field-rtl">البريد الإلكتروني</FieldLabel>
      <Input id="field-rtl" type="email" dir="rtl" defaultValue="خطأ" />
      <FieldDescription>أدخل البريد الإلكتروني لحسابك.</FieldDescription>
      <FieldError>أدخل عنوان بريد إلكتروني صالحًا.</FieldError>
    </Field>
  ),
};

export const ErrorFollowsInvalid: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'FieldError shows only while its Field is invalid; the control takes the invalid paint from the same Field.' } },
  },
  render: () => (
    <Stack gap="md">
      <Field>
        <FieldLabel htmlFor="field-follow-valid">Valid</FieldLabel>
        <Input id="field-follow-valid" />
        <FieldError>Hidden while valid.</FieldError>
      </Field>
      <Field invalid>
        <FieldLabel htmlFor="field-follow-invalid">Invalid</FieldLabel>
        <Input id="field-follow-invalid" />
        <FieldError>Shown while invalid.</FieldError>
      </Field>
    </Stack>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.queryByText('Hidden while valid.')).toBeNull();
    await expect(canvas.getByRole('alert')).toHaveTextContent('Shown while invalid.');
    await expect(canvas.getByLabelText('Invalid')).toHaveAttribute('aria-invalid', 'true');
    await expect(canvas.getByLabelText('Valid')).not.toHaveAttribute('aria-invalid');
  },
};

export const LabelFocusesControl: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'Clicking a FieldLabel focuses the control it points at, and an invalid Field exposes its error as an alert.' } },
  },
  render: () => (
    <Field invalid>
      <FieldLabel htmlFor="field-check">Email</FieldLabel>
      <Input id="field-check" type="email" />
      <FieldError>Enter a valid email address.</FieldError>
    </Field>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByText('Email'));
    await expect(canvas.getByLabelText('Email')).toHaveFocus();
    await expect(canvas.getByRole('alert')).toHaveTextContent('Enter a valid email address.');
  },
};
