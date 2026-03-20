import {
  List,
  Datagrid,
  TextField,
  Edit,
  Create,
  SimpleForm,
  TextInput,
  required,
} from "react-admin";

export const ContactsList = () => (
  <List resource="contacts" title="Контакти та Соцмережі">
    <Datagrid rowClick="edit">
      <TextField source="phone" label="Телефон" />
      <TextField source="city" label="Місто" />
      <TextField source="email" label="Email" />
    </Datagrid>
  </List>
);

export const ContactsCreate = () => (
  <Create title="Створити контактні дані">
    <SimpleForm>
      <TextInput source="phone" label="Телефон" validate={[required()]} fullWidth />
      <TextInput source="email" label="Email" validate={[required()]} fullWidth />
      <TextInput source="address" label="Адреса" validate={[required()]} fullWidth />
      <TextInput source="city" label="Місто" validate={[required()]} fullWidth />
      <TextInput source="workHoursWeek" label="Години роботи (Будні)" validate={[required()]} fullWidth />
      <TextInput source="workHoursWeekend" label="Години роботи (Вихідні)" validate={[required()]} fullWidth />
      <TextInput source="instagram" label="Instagram URL" validate={[required()]} fullWidth />
      <TextInput source="facebook" label="Facebook URL" validate={[required()]} fullWidth />
      <TextInput source="telegram" label="Telegram URL" validate={[required()]} fullWidth />
    </SimpleForm>
  </Create>
);

export const ContactsEdit = () => (
  <Edit title="Редагувати контактні дані">
    <SimpleForm>
      <TextInput source="phone" label="Телефон" validate={[required()]} fullWidth />
      <TextInput source="email" label="Email" validate={[required()]} fullWidth />
      <TextInput source="address" label="Адреса" validate={[required()]} fullWidth />
      <TextInput source="city" label="Місто" validate={[required()]} fullWidth />
      <TextInput source="workHoursWeek" label="Години роботи (Будні)" validate={[required()]} fullWidth />
      <TextInput source="workHoursWeekend" label="Години роботи (Вихідні)" validate={[required()]} fullWidth />
      <TextInput source="instagram" label="Instagram URL" validate={[required()]} fullWidth />
      <TextInput source="facebook" label="Facebook URL" validate={[required()]} fullWidth />
      <TextInput source="telegram" label="Telegram URL" validate={[required()]} fullWidth />
    </SimpleForm>
  </Edit>
);
