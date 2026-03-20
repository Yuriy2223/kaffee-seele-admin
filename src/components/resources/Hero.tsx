import {
  List,
  Datagrid,
  TextField,
  Edit,
  Create,
  SimpleForm,
  TextInput,
  ImageField,
} from 'react-admin';
import CloudinaryImageInput from '../CloudinaryImageInput';

export const HeroList = () => (
  <List resource="hero" title="Головна секція (Hero)">
    <Datagrid rowClick="edit">
      <TextField source="firstLine" label="Вітання (ряд. 1)" />
      <TextField source="secondLine" label="Назва (ряд. 2)" />
      <ImageField source="backgroundImage" label="Фон" />
    </Datagrid>
  </List>
);

export const HeroCreate = () => (
  <Create title="Створити контент Hero">
    <SimpleForm>
      <TextInput source="firstLine" label="Вітання (ряд. 1)" fullWidth />
      <TextInput source="secondLine" label="Назва (ряд. 2)" fullWidth />
      <TextInput source="subtitle" label="Підзаголовок" multiline fullWidth />
      <CloudinaryImageInput source="backgroundImage" label="Фонове зображення" />
    </SimpleForm>
  </Create>
);

export const HeroEdit = () => (
  <Edit title="Редагування Hero">
    <SimpleForm>
      <TextInput source="firstLine" label="Вітання (ряд. 1)" fullWidth />
      <TextInput source="secondLine" label="Назва (ряд. 2)" fullWidth />
      <TextInput source="subtitle" label="Підзаголовок" multiline fullWidth />
      <CloudinaryImageInput source="backgroundImage" label="Фонове зображення" />
    </SimpleForm>
  </Edit>
);
