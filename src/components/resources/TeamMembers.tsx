import {
  List,
  Datagrid,
  TextField,
  Edit,
  SimpleForm,
  TextInput,
  Create,
  ArrayInput,
  SimpleFormIterator,
} from 'react-admin';
import CloudinaryImageInput from '../CloudinaryImageInput';

export const TeamMemberList = () => (
  <List>
    <Datagrid rowClick="edit">
      <TextField source="name" />
      <TextField source="position" />
      <TextField source="experience" />
    </Datagrid>
  </List>
);

export const TeamMemberEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="name" fullWidth />
      <TextInput source="position" fullWidth />
      <TextInput source="description" multiline fullWidth />
      <CloudinaryImageInput source="image" />
      <TextInput source="specialty" fullWidth />
      <TextInput source="favoriteCoffee" fullWidth />
      <TextInput source="quote" multiline fullWidth />
      <TextInput source="experience" fullWidth />
      <ArrayInput source="achievements">
        <SimpleFormIterator>
          <TextInput source="" label="Досягнення" fullWidth />
        </SimpleFormIterator>
      </ArrayInput>
      <ArrayInput source="hobbies">
        <SimpleFormIterator>
          <TextInput source="" label="Хобі" fullWidth />
        </SimpleFormIterator>
      </ArrayInput>
    </SimpleForm>
  </Edit>
);

export const TeamMemberCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="name" fullWidth />
      <TextInput source="position" fullWidth />
      <TextInput source="description" multiline fullWidth />
      <CloudinaryImageInput source="image" />
      <TextInput source="specialty" fullWidth />
      <TextInput source="favoriteCoffee" fullWidth />
      <TextInput source="quote" multiline fullWidth />
      <TextInput source="experience" fullWidth />
      <ArrayInput source="achievements">
        <SimpleFormIterator>
          <TextInput source="" label="Досягнення" fullWidth />
        </SimpleFormIterator>
      </ArrayInput>
      <ArrayInput source="hobbies">
        <SimpleFormIterator>
          <TextInput source="" label="Хобі" fullWidth />
        </SimpleFormIterator>
      </ArrayInput>
    </SimpleForm>
  </Create>
);
