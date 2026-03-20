import {
  List,
  Datagrid,
  TextField,
  ImageField,
  Create,
  Edit,
  SimpleForm,
  TextInput,
  SelectInput,
  required,
} from "react-admin";
import CloudinaryImageInput from "../CloudinaryImageInput";

const categories = [
  { id: "interior", name: "Інтер'єр" },
  { id: "process", name: "Приготування" },
  { id: "exterior", name: "Екстер'єр" },
  { id: "visitors", name: "Відвідувачі" },
  { id: "events", name: "Події" },
];

export const GalleryList = () => (
  <List title="Галерея зображень">
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <ImageField source="src" label="Зображення" sx={{ "& img": { maxWidth: 100, maxHeight: 100, objectFit: 'cover' } }} />
      <TextField source="alt" label="Опис" />
      <TextField source="category" label="Категорія" />
    </Datagrid>
  </List>
);

export const GalleryCreate = () => (
  <Create title="Додати зображення">
    <SimpleForm>
      <CloudinaryImageInput source="src" label="Фото" validate={[required()]} />
      <TextInput source="alt" label="Опис (Alt)" fullWidth validate={[required()]} />
      <SelectInput 
        source="category" 
        label="Категорія" 
        choices={categories} 
        fullWidth 
        validate={[required()]} 
      />
    </SimpleForm>
  </Create>
);

export const GalleryEdit = () => (
  <Edit title="Редагувати зображення">
    <SimpleForm>
      <CloudinaryImageInput source="src" label="Фото" validate={[required()]} />
      <TextInput source="alt" label="Опис (Alt)" fullWidth validate={[required()]} />
      <SelectInput 
        source="category" 
        label="Категорія" 
        choices={categories} 
        fullWidth 
        validate={[required()]} 
      />
    </SimpleForm>
  </Edit>
);
