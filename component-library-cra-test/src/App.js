import {
  Button,
  Card,
  Dropdown,
  Label,
  Text,
  Image,
  HeroImage,
  Table,
  RadioButton,
} from 'react-component-library';
function App() {
  return (
    <div
      style={{
        padding: '30px',
        fontFamily: 'Arial',
        display: 'grid',
        gap: '20px',
      }}
    >
      <h1>My React Component Library</h1>

      <h2>Radio Button Component</h2>

      <h3>Default Radio Button</h3>

      <RadioButton label="Option 1" name="default-option" value="option1" />
      <RadioButton label="Option 2" name="newOption" value="option2" />

      <h3>Selected Radio Button</h3>

      <RadioButton label="Selected Option" name="selected-option" defaultChecked />

      <h3>Disabled Radio Button</h3>

      <RadioButton label="Disabled Option" name="disabled-option" disabled />

      <h3>Disabled Selected Radio Button</h3>

      <RadioButton
        label="Disabled Selected Option"
        name="disabled-selected-option"
        defaultChecked
        disabled
      />

      <h3>Radio Button Group</h3>

      <RadioButton
        label="Small"
        name="size"
        value="small"
        onChange={(e) => console.log(e.target.value)}
      />

      <RadioButton
        label="Medium"
        name="size"
        value="medium"
        defaultChecked
        onChange={(e) => console.log(e.target.value)}
      />

      <RadioButton
        label="Large"
        name="size"
        value="large"
        onChange={(e) => console.log(e.target.value)}
      />

      <h2>Table Component</h2>

      <h3>Default Table</h3>

      <Table
        headers={['Product', 'Quantity', 'Price']}
        rows={[
          ['Keyboard', 1, '$50'],
          ['Mouse', 2, '$40'],
          ['Monitor', 1, '$200'],
        ]}
        footer={['Total', 4, '$290']}
        onClick={() => alert('Table clicked!')}
      />

      <h3>Disabled Table</h3>

      <Table
        headers={['Product', 'Quantity', 'Price']}
        rows={[
          ['Keyboard', 1, '$50'],
          ['Mouse', 2, '$40'],
          ['Monitor', 1, '$200'],
        ]}
        footer={['Total', 4, '$290']}
        disabled
        onClick={() => alert('Table clicked!')}
      />

      <h2>Hero Image Component</h2>

      <h3>Default Hero Image</h3>

      <HeroImage
        src="https://picsum.photos/id/10/1200/400"
        title="Welcome to our website"
        height="300px"
        onClick={() => alert('Hero clicked!')}
      />

      <h3>Disabled Hero Image</h3>

      <HeroImage
        src="https://picsum.photos/id/10/1200/400"
        title="Welcome to our website"
        height="300px"
        disabled
        onClick={() => alert('Hero clicked!')}
      />

      <h2>Image Component</h2>

      <h3>Default Image</h3>

      <Image
        src="https://picsum.photos/id/10/300/200"
        alt="Landscape"
        width={300}
        height={200}
        onClick={() => alert('Image clicked!')}
      />

      <h3>Disabled Image</h3>

      <Image
        src="https://picsum.photos/id/10/300/200"
        alt="Disabled landscape"
        width={300}
        height={200}
        disabled
        onClick={() => alert('Image clicked!')}
      />

      <h2>Text Component</h2>

      <Text>This is the default text component.</Text>

      <Text disabled>This text is disabled.</Text>

      <h2>Text Sizes</h2>

      <Text size="small">Small text</Text>
      <Text size="medium">Medium text</Text>
      <Text size="large">Large text</Text>
      <Text size="extra-large">Extra large text</Text>

      <h2>Text Weights</h2>

      <Text weight="normal">Normal text</Text>
      <Text weight="medium">Medium text</Text>
      <Text weight="semibold">Semibold text</Text>
      <Text weight="bold">Bold text</Text>

      <h2>Text Alignment</h2>

      <Text align="left">Left aligned</Text>
      <Text align="center">Center aligned</Text>
      <Text align="right">Right aligned</Text>

      <h2>Custom Colors</h2>

      <Text color="#2563eb">Blue text</Text>
      <Text color="#16a34a">Green text</Text>
      <Text color="#dc2626">Red text</Text>

      <h2>Semantic HTML</h2>

      <Text as="h1" size="extra-large" weight="bold">
        Heading 1
      </Text>

      <Text as="h2" size="large" weight="bold">
        Heading 2
      </Text>

      <Text>
        This paragraph contains{' '}
        <Text as="span" weight="bold" color="#2563eb">
          highlighted text
        </Text>
        .
      </Text>

      <h2>Disabled Text With Link</h2>

      <Text disabled>
        This link should not work: <a href="https://example.com">Learn More</a>
      </Text>

      <h2>Label Component</h2>

      <div>
        <Label text="Default Label" />
      </div>

      <div>
        <Label text="Disabled Label" disabled />
      </div>

      <div>
        <Label text="Required Label" required />
      </div>

      <h2>Label Sizes</h2>

      <div>
        <Label text="Small Label" size="small" />
        <Label text="Medium Label" size="medium" />
        <Label text="Large Label" size="large" />
      </div>

      <h2>Label With Input</h2>

      <div>
        <Label text="Username" htmlFor="username" />
        <input id="username" type="text" />
      </div>

      <h2>Disabled Label With Input</h2>

      <div>
        <Label text="Username" htmlFor="disabled-username" disabled />
        <input id="disabled-username" type="text" />
      </div>

      <h2>Dropdown Component</h2>

      <Dropdown
        label="Choose a fruit"
        placeholder="Select a fruit"
        options={[
          { label: 'Apple', value: 'apple' },
          { label: 'Banana', value: 'banana' },
          { label: 'Orange', value: 'orange' },
        ]}
        onChange={(event) => console.log(event.target.value)}
      />

      <h2>Disabled Dropdown</h2>

      <Dropdown
        label="Choose a fruit"
        placeholder="Dropdown disabled"
        options={[
          { label: 'Apple', value: 'apple' },
          { label: 'Banana', value: 'banana' },
          { label: 'Orange', value: 'orange' },
        ]}
        disabled
      />

      <Card heading="Welcome!">
        <p>This is my first reusable Card component.</p>
        <p>It can contain other React elements.</p>
      </Card>

      <Card heading="My Profile">
        <p>Name: Christopher</p>
        <Button label="View Profile" onClick={() => alert('Profile clicked!')} />
      </Card>

      <Card heading="Disabled Card" disabled>
        <p>This card has no heading.</p>
      </Card>
    </div>
  );
}

export default App;
