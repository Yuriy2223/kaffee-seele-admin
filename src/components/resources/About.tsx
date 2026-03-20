import {
  List,
  Datagrid,
  TextField,
  Edit,
  Create,
  SimpleForm,
  TextInput,
  ArrayInput,
  SimpleFormIterator,
} from 'react-admin';
import CloudinaryImageInput from '../CloudinaryImageInput';

export const AboutList = () => (
  <List resource="about" title="Секція Про нас">
    <Datagrid rowClick="edit">
      <TextField source="title" label="Заголовок" />
      <TextField source="subtitle" label="Підзаголовок" />
    </Datagrid>
  </List>
);

export const AboutCreate = () => (
  <Create title="Створити контент About">
    <SimpleForm>
      <TextInput source="title" label="Заголовок (н-ад: Про нас)" fullWidth />
      <TextInput source="subtitle" label="Підзаголовок (н-ад: Наша історія)" fullWidth />
      
      <ArrayInput source="story" label="Текст історії (абзаци)">
        <SimpleFormIterator>
          <TextInput source="text" label="Абзац" multiline fullWidth />
        </SimpleFormIterator>
      </ArrayInput>

      <ArrayInput source="images" label="Галерея фото (3 шт)">
        <SimpleFormIterator>
          <CloudinaryImageInput source="url" label="Фото" />
        </SimpleFormIterator>
      </ArrayInput>
    </SimpleForm>
  </Create>
);

export const AboutEdit = () => (
  <Edit title="Редагування About">
    <SimpleForm>
      <TextInput source="title" label="Заголовок" fullWidth />
      <TextInput source="subtitle" label="Підзаголовок" fullWidth />
      
      <ArrayInput source="story" label="Текст історії (абзаци)">
        <SimpleFormIterator>
          <TextInput source="text" label="Абзац" multiline fullWidth />
        </SimpleFormIterator>
      </ArrayInput>

      <ArrayInput source="images" label="Галерея фото">
        <SimpleFormIterator>
          <CloudinaryImageInput source="url" label="Фото" />
        </SimpleFormIterator>
      </ArrayInput>
    </SimpleForm>
  </Edit>
);
