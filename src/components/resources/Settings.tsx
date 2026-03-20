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

export const SettingsList = () => (
  <List actions={false} resource="site-settings" title="Налаштування сайту">
    <Datagrid rowClick="edit">
      <TextField source="heroFirstLine" label="Вітання (ряд. 1)" />
      <TextField source="heroSecondLine" label="Назва (ряд. 2)" />
      <ImageField source="heroBackgroundImage" label="Фон Hero" />
    </Datagrid>
  </List>
);

export const SettingsCreate = () => (
  <Create title="Створити початкові налаштування">
    <SimpleForm>
      <TextInput source="heroFirstLine" label="Вітання (ряд. 1)" fullWidth defaultValue="Ласкаво просимо до" />
      <TextInput source="heroSecondLine" label="Назва (ряд. 2)" fullWidth defaultValue="'Кава для душі'" />
      <TextInput source="heroSubtitle" label="Підзаголовок" multiline fullWidth defaultValue="Ваш острівець спокою у вирі міста" />
      <CloudinaryImageInput source="heroBackgroundImage" label="Фонове зображення" />
    </SimpleForm>
  </Create>
);

export const SettingsEdit = () => (
  <Edit title="Редагування Hero та загальних налаштувань">
    <SimpleForm>
      <TextInput source="heroFirstLine" label="Вітання (ряд. 1)" fullWidth />
      <TextInput source="heroSecondLine" label="Назва (ряд. 2)" fullWidth />
      <TextInput source="heroSubtitle" label="Підзаголовок" multiline fullWidth />
      <CloudinaryImageInput source="heroBackgroundImage" label="Фонове зображення" />
    </SimpleForm>
  </Edit>
);
