import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Checkbox } from '@workspace/ds/checkbox';
import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';
import { Label } from '@workspace/ds/label';
import { RadioGroup } from '@workspace/ds/radio-group';
import { Separator } from '@workspace/ds/separator';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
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
  component: Field.Root,
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'inline-radio',
      options: ORIENTATIONS,
      description:
        'How the label and the control sit. `responsive` is a column until its Field.Group is 28rem wide, then a row. Default `vertical`.',
    },
    children: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component:
          'The layout of one form control with its label, description and error. Group fields with Field.Set (a titled '
          + 'group, rendered as a `fieldset`) and Field.Group (a plain column of fields). Use Label alone for a control '
          + 'that is not part of a form.',
      },
    },
  },
} satisfies Meta<typeof Field.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { orientation: 'vertical' },
  parameters: {
    docs: { description: { story: 'A label, a control and a description. Use the controls to change the orientation.' } },
  },
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label htmlFor="field-demo-name">Name</Field.Label>
      <Input id="field-demo-name" placeholder="Evil Rabbit" />
      <Field.Description>Your full name, as it appears on the card.</Field.Description>
    </Field.Root>
  ),
};

export const HorizontalLayout: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        story: 'A horizontal field puts the control beside its text. Wrap the label, description and error in '
          + 'Field.Content so they stay together in one column.',
      },
    },
  },
  render: () => (
    <Field.Group gap="xl">
      <Framed caption="Label only">
        <Field.Root orientation="horizontal">
          <Field.Label htmlFor="field-horizontal-label">Name</Field.Label>
          <Input id="field-horizontal-label" placeholder="Evil Rabbit" />
        </Field.Root>
      </Framed>
      <Framed caption="With description">
        <Field.Root orientation="horizontal">
          <Field.Header>
            <Field.Label htmlFor="field-horizontal-description">Name</Field.Label>
            <Field.Description>Provide your full name for identification.</Field.Description>
          </Field.Header>
          <Input id="field-horizontal-description" placeholder="Evil Rabbit" />
        </Field.Root>
      </Framed>
      <Framed caption="With error">
        <Field.Root orientation="horizontal" invalid>
          <Field.Content>
            <Field.Header>
              <Field.Label htmlFor="field-horizontal-error">Email</Field.Label>
              <Field.Description>We only use it to send receipts.</Field.Description>
            </Field.Header>
            <Field.Error>Enter a valid email address.</Field.Error>
          </Field.Content>
          <Input id="field-horizontal-error" type="email" defaultValue="not-an-email" />
        </Field.Root>
      </Framed>
    </Field.Group>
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
    <Field.Group>
      <Field.Root orientation="responsive">
        <Field.Header>
          <Field.Label htmlFor="field-responsive-name">Name</Field.Label>
          <Field.Description>Provide your full name for identification.</Field.Description>
        </Field.Header>
        <Input id="field-responsive-name" placeholder="Evil Rabbit" />
      </Field.Root>
      <Field.Separator><Separator /></Field.Separator>
      <Field.Root orientation="responsive">
        <Field.Header>
          <Field.Label htmlFor="field-responsive-email">Email</Field.Label>
          <Field.Description>We only use it to send receipts.</Field.Description>
        </Field.Header>
        <Input id="field-responsive-email" type="email" placeholder="m@example.com" />
      </Field.Root>
    </Field.Group>
  ),
};

export const Legends: Story = {
  parameters: {
    docs: { description: { story: 'The two legend variants of a Field.Set: `legend` for a section, `label` for a smaller group.' } },
  },
  render: () => (
    <Field.Group gap="xl">
      {LEGEND_VARIANTS.map((variant) => (
        <Framed key={variant} caption={variant}>
          <Field.Set>
            <Field.SetHeader>
              <Field.SetTitle variant={variant}>Notifications</Field.SetTitle>
              <Field.SetDescription>Choose how we reach you.</Field.SetDescription>
            </Field.SetHeader>
          </Field.Set>
        </Framed>
      ))}
    </Field.Group>
  ),
};

export const Titles: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Field.Label is a `label` that focuses its control. Field.Title is plain text, for a field whose '
          + 'control is already labelled, such as a choice card.',
      },
    },
  },
  render: () => (
    <Field.Group gap="xl">
      <Framed caption="FieldLabel">
        <Field.Root>
          <Field.Label htmlFor="field-title-label">Price</Field.Label>
          <Input id="field-title-label" placeholder="200" />
        </Field.Root>
      </Framed>
      <Framed caption="FieldTitle">
        <Field.Root>
          <Field.Title>Price</Field.Title>
          <Input aria-label="Price" placeholder="200" />
        </Field.Root>
      </Framed>
    </Field.Group>
  ),
};

export const States: Story = {
  parameters: {
    docs: { description: { story: 'A field at rest, disabled and invalid. Set `disabled` or `invalid` on the Field; its controls and label follow.' } },
  },
  render: () => (
    <Field.Group gap="xl">
      <Framed caption="Rest">
        <Field.Root>
          <Field.Label htmlFor="field-state-rest">Email</Field.Label>
          <Input id="field-state-rest" type="email" defaultValue="m@example.com" />
          <Field.Description>Enter the email for your account.</Field.Description>
        </Field.Root>
      </Framed>
      <Framed caption="Disabled">
        <Field.Root disabled>
          <Field.Label htmlFor="field-state-disabled">Email</Field.Label>
          <Input id="field-state-disabled" type="email" defaultValue="m@example.com" />
          <Field.Description>Enter the email for your account.</Field.Description>
        </Field.Root>
      </Framed>
      <Framed caption="Invalid">
        <Field.Root invalid>
          <Field.Label htmlFor="field-state-invalid">Email</Field.Label>
          <Input id="field-state-invalid" type="email" defaultValue="not-an-email" />
          <Field.Description>Enter the email for your account.</Field.Description>
          <Field.Error>Enter a valid email address.</Field.Error>
        </Field.Root>
      </Framed>
    </Field.Group>
  ),
};

/** Composes a `Field.Error` from a list of messages: none render nothing, one is text, several are a list. */
function ErrorMessages({ messages }: { messages: string[] }): React.JSX.Element | null {
  const unique = [...new Set(messages)];
  if (unique.length === 0) {
    return null;
  }
  return (
    <Field.Error>
      {unique.length === 1
        ? unique[0]
        : (
          <Field.ErrorList>
            {unique.map((message) => <Text key={message} render={<li />}>{message}</Text>)}
          </Field.ErrorList>
        )}
    </Field.Error>
  );
}

export const Errors: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Field.Error takes children: text for one message, or a `Field.ErrorList` of `li` elements for several. '
          + 'The story composes a list from an array, collapsing duplicates and rendering nothing for an empty one.',
      },
    },
  },
  render: () => (
    <Field.Group gap="xl">
      <Framed caption="Children">
        <Field.Root invalid><Field.Error>Custom message.</Field.Error></Field.Root>
      </Framed>
      <Framed caption="One error">
        <Field.Root invalid><ErrorMessages messages={['This field is required.']} /></Field.Root>
      </Framed>
      <Framed caption="Several errors">
        <Field.Root invalid><ErrorMessages messages={['Too short.', 'Needs a number.']} /></Field.Root>
      </Framed>
      <Framed caption="Duplicate errors collapse">
        <Field.Root invalid>
          <ErrorMessages messages={['This field is required.', 'This field is required.']} />
        </Field.Root>
      </Framed>
      <Framed caption="Empty list renders nothing">
        <Field.Root invalid><ErrorMessages messages={[]} /></Field.Root>
      </Framed>
    </Field.Group>
  ),
};

export const Descriptions: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A description sits under the control, under the label when both are wrapped in Field.Content, '
          + 'or under a legend.',
      },
    },
  },
  render: () => (
    <Field.Group gap="xl">
      <Framed caption="Under the control">
        <Field.Root>
          <Field.Label htmlFor="field-description-below">Username</Field.Label>
          <Input id="field-description-below" placeholder="Max Leiter" />
          <Field.Description>Choose a unique username for your account.</Field.Description>
        </Field.Root>
      </Framed>
      <Framed caption="Under the label, in FieldContent">
        <Field.Root>
          <Field.Header>
            <Field.Label htmlFor="field-description-above">Password</Field.Label>
            <Field.Description>Must be at least 8 characters long.</Field.Description>
          </Field.Header>
          <Input id="field-description-above" type="password" placeholder="••••••••" />
        </Field.Root>
      </Framed>
      <Framed caption="Under a legend">
        <Field.Set>
          <Field.SetHeader>
            <Field.SetTitle>Address</Field.SetTitle>
            <Field.SetDescription>We need it to deliver your order.</Field.SetDescription>
          </Field.SetHeader>
        </Field.Set>
      </Framed>
    </Field.Group>
  ),
};

export const Controls: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A horizontal field pairs a label with a checkbox or radio. Field.Content holds a label and its '
          + 'description, and the control keeps its place beside them.',
      },
    },
  },
  render: () => (
    <Field.Group gap="xl">
      <Framed caption="Checkbox beside a label">
        <Field.Root orientation="horizontal">
          <Checkbox.Root id="field-control-terms" defaultChecked />
          <Field.Label htmlFor="field-control-terms">Accept terms and conditions</Field.Label>
        </Field.Root>
      </Framed>
      <Framed caption="Checkbox with a description">
        <Field.Root orientation="horizontal">
          <Checkbox.Root id="field-control-sync" defaultChecked />
          <Field.Header>
            <Field.Label htmlFor="field-control-sync">Sync folders</Field.Label>
            <Field.Description>Your folders are synced with cloud storage.</Field.Description>
          </Field.Header>
        </Field.Root>
      </Framed>
      <Framed caption="Control after the content">
        <Field.Root orientation="horizontal">
          <Field.Header>
            <Field.Label htmlFor="field-control-mfa">Multi-factor authentication</Field.Label>
            <Field.Description>Use a one-time code sent to your email.</Field.Description>
          </Field.Header>
          <Checkbox.Root id="field-control-mfa" />
        </Field.Root>
      </Framed>
    </Field.Group>
  ),
};

export const ChoiceCards: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A Field.ChoiceCard wraps a whole Field in one label and shows it as a bordered card; the checked one takes the primary paint.',
      },
    },
  },
  render: () => (
    <Field.Set>
      <Field.SetHeader>
        <Field.SetTitle variant="label">Plan</Field.SetTitle>
        <Field.SetDescription>Select the plan for your team.</Field.SetDescription>
      </Field.SetHeader>
      <RadioGroup.Root defaultValue="plus">
        {PLANS.map((plan) => (
          <Field.ChoiceCard key={plan.value} htmlFor={`field-plan-${plan.value}`}>
            <Field.Root orientation="horizontal">
              <Field.Header>
                <Field.Title>{plan.title}</Field.Title>
                <Field.Description>{plan.description}</Field.Description>
              </Field.Header>
              <RadioGroup.Item value={plan.value} id={`field-plan-${plan.value}`} />
            </Field.Root>
          </Field.ChoiceCard>
        ))}
      </RadioGroup.Root>
    </Field.Set>
  ),
};

export const LabelAlone: Story = {
  parameters: {
    docs: { description: { story: 'Label outside a Field, next to a checkbox. Use it when there is no description or error.' } },
  },
  render: () => (
    <Stack orientation="horizontal">
      <Checkbox.Root id="field-label-terms" />
      <Label htmlFor="field-label-terms">Accept terms and conditions</Label>
    </Stack>
  ),
};

export const Separators: Story = {
  parameters: {
    storyWidth: 'md',
    docs: { description: { story: 'Field.Separator is a rule between fields, with optional text centered on it. Long text wraps and the rules keep to either side of it.' } },
  },
  render: () => (
    <Field.Group>
      <Framed caption="Plain">
        <Field.Group>
          <Field.Root>
            <Field.Label htmlFor="field-separator-first">First name</Field.Label>
            <Input id="field-separator-first" />
          </Field.Root>
          <Field.Separator><Separator /></Field.Separator>
          <Field.Root>
            <Field.Label htmlFor="field-separator-last">Last name</Field.Label>
            <Input id="field-separator-last" />
          </Field.Root>
        </Field.Group>
      </Framed>
      <Framed caption="With text">
        <Field.Group>
          <Field.Root>
            <Field.Label htmlFor="field-separator-email">Email</Field.Label>
            <Input id="field-separator-email" type="email" placeholder="m@example.com" />
          </Field.Root>
          <Field.Separator>
            <Separator />
            <Field.SeparatorContent>Or continue with</Field.SeparatorContent>
            <Separator />
          </Field.Separator>
          <Button variant="outline">Continue with GitHub</Button>
        </Field.Group>
      </Framed>
      <Framed caption="With long text">
        <Field.Group>
          <Field.Root>
            <Field.Label htmlFor="field-separator-long">Email</Field.Label>
            <Input id="field-separator-long" type="email" />
          </Field.Root>
          <Field.Separator>
            <Separator />
            <Field.SeparatorContent>Or continue with one of the providers below</Field.SeparatorContent>
            <Separator />
          </Field.Separator>
          <Button variant="outline">Continue with GitHub</Button>
        </Field.Group>
      </Framed>
    </Field.Group>
  ),
};

export const Grouping: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Field.Group stacks fields and sets the width a responsive field reads. Field.Set nests inside it '
          + 'to title a part of the form.',
      },
    },
  },
  render: () => (
    <Field.Group>
      <Field.Set>
        <Field.SetHeader>
          <Field.SetTitle>Address Information</Field.SetTitle>
          <Field.SetDescription>We need your address to deliver your order.</Field.SetDescription>
        </Field.SetHeader>
        <Field.Group>
          <Field.Root>
            <Field.Label htmlFor="field-group-street">Street Address</Field.Label>
            <Input id="field-group-street" placeholder="123 Main St" />
          </Field.Root>
          <Stack orientation="horizontal" gap="lg">
            <Field.Root>
              <Field.Label htmlFor="field-group-city">City</Field.Label>
              <Input id="field-group-city" placeholder="New York" />
            </Field.Root>
            <Field.Root>
              <Field.Label htmlFor="field-group-zip">Postal Code</Field.Label>
              <Input id="field-group-zip" placeholder="90502" />
            </Field.Root>
          </Stack>
        </Field.Group>
      </Field.Set>
    </Field.Group>
  ),
};

export const Composition: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'A complete form: sets, groups, descriptions, a separator and a row of actions.' } },
  },
  render: () => (
    <Box render={<form />}>
      <Field.Group>
        <Field.Set>
          <Field.SetHeader>
            <Field.SetTitle>Payment Method</Field.SetTitle>
            <Field.SetDescription>All transactions are secure and encrypted.</Field.SetDescription>
          </Field.SetHeader>
          <Field.Group>
            <Field.Root>
              <Field.Label htmlFor="field-form-name">Name on Card</Field.Label>
              <Input id="field-form-name" placeholder="Evil Rabbit" required />
            </Field.Root>
            <Field.Root>
              <Field.Label htmlFor="field-form-number">Card Number</Field.Label>
              <Input id="field-form-number" placeholder="1234 5678 9012 3456" required />
              <Field.Description>Enter your 16-digit card number.</Field.Description>
            </Field.Root>
          </Field.Group>
        </Field.Set>
        <Field.Separator><Separator /></Field.Separator>
        <Field.Set>
          <Field.SetHeader>
            <Field.SetTitle>Billing Address</Field.SetTitle>
            <Field.SetDescription>The billing address associated with your payment method.</Field.SetDescription>
          </Field.SetHeader>
          <Field.Root orientation="horizontal">
            <Checkbox.Root id="field-form-same" defaultChecked />
            <Field.Label htmlFor="field-form-same">Same as shipping address</Field.Label>
          </Field.Root>
        </Field.Set>
        <Field.Root orientation="horizontal">
          <Button type="submit">Submit</Button>
          <Button type="button" variant="outline">Cancel</Button>
        </Field.Root>
      </Field.Group>
    </Box>
  ),
};

export const LongContent: Story = {
  parameters: {
    storyWidth: 'sm',
    docs: { description: { story: 'Long labels and descriptions wrap inside the field instead of overflowing it.' } },
  },
  render: () => (
    <Field.Root>
      <Field.Label htmlFor="field-long">A label that is long enough to wrap onto a second line</Field.Label>
      <Input id="field-long" />
      <Field.Description>
        A description that runs over several lines, so you can see how the text wraps and how far it sits from the
        control above it.
      </Field.Description>
      <Field.Error>An error message that is also long enough to wrap onto another line.</Field.Error>
    </Field.Root>
  ),
};

export const ErrorFollowsInvalid: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'Field.Error shows only while its Field is invalid; the control takes the invalid paint from the same Field.' } },
  },
  render: () => (
    <Stack gap="lg">
      <Field.Root>
        <Field.Label htmlFor="field-follow-valid">Valid</Field.Label>
        <Input id="field-follow-valid" />
        <Field.Error>Hidden while valid.</Field.Error>
      </Field.Root>
      <Field.Root invalid>
        <Field.Label htmlFor="field-follow-invalid">Invalid</Field.Label>
        <Input id="field-follow-invalid" />
        <Field.Error>Shown while invalid.</Field.Error>
      </Field.Root>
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
    docs: { description: { story: 'Clicking a Field.Label focuses the control it points at, and an invalid Field exposes its error as an alert.' } },
  },
  render: () => (
    <Field.Root invalid>
      <Field.Label htmlFor="field-check">Email</Field.Label>
      <Input id="field-check" type="email" />
      <Field.Error>Enter a valid email address.</Field.Error>
    </Field.Root>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByText('Email'));
    await expect(canvas.getByLabelText('Email')).toHaveFocus();
    await expect(canvas.getByRole('alert')).toHaveTextContent('Enter a valid email address.');
  },
};

export const Rtl: Story = {
  parameters: {
    docs: { description: { story: 'The label, description and error follow the inline direction.' } },
  },
  render: () => (
    <Field.Root dir="rtl" invalid>
      <Field.Label htmlFor="field-rtl">البريد الإلكتروني</Field.Label>
      <Input id="field-rtl" type="email" dir="rtl" defaultValue="خطأ" />
      <Field.Description>أدخل البريد الإلكتروني لحسابك.</Field.Description>
      <Field.Error>أدخل عنوان بريد إلكتروني صالحًا.</Field.Error>
    </Field.Root>
  ),
};
