import { List, Datagrid, TextField, NumberField, Create, Edit, SimpleForm, TextInput, NumberInput } from 'react-admin';
import CloudinaryImageInput from '../CloudinaryImageInput';

export const CoffeeMenuList = () => (
    <List>
        <Datagrid rowClick="edit">
            <TextField source="id" />
            <TextField source="name" />
            <NumberField source="price" />
        </Datagrid>
    </List>
);

export const CoffeeMenuCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="id" />
            <TextInput source="name" fullWidth />
            <TextInput source="description" multiline fullWidth />
            <NumberInput source="price" />
            <CloudinaryImageInput source="image" label="Image" />
            <TextInput source="icon" fullWidth />
        </SimpleForm>
    </Create>
);

export const CoffeeMenuEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" />
            <TextInput source="name" fullWidth />
            <TextInput source="description" multiline fullWidth />
            <NumberInput source="price" />
            <CloudinaryImageInput source="image" label="Image" />
            <TextInput source="icon" fullWidth />
        </SimpleForm>
    </Edit>
);
