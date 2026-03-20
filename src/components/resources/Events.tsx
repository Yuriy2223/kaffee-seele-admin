import { List, Datagrid, TextField, DateField, NumberField, Create, Edit, SimpleForm, TextInput, NumberInput, DateInput } from 'react-admin';
import CloudinaryImageInput from '../CloudinaryImageInput';

export const EventList = () => (
    <List>
        <Datagrid rowClick="edit">
            <TextField source="title" />
            <DateField source="date" />
            <TextField source="category" />
            <NumberField source="maxParticipants" />
        </Datagrid>
    </List>
);

export const EventCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="title" fullWidth />
            <DateInput source="date" />
            <TextInput source="time" />
            <TextInput source="duration" />
            <TextInput source="price" />
            <TextInput source="description" multiline fullWidth />
            <CloudinaryImageInput source="image" label="Event Image" />
            <TextInput source="category" />
            <NumberInput source="maxParticipants" />
            <NumberInput source="currentParticipants" />
            <TextInput source="location" />
        </SimpleForm>
    </Create>
);

export const EventEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="title" fullWidth />
            <DateInput source="date" />
            <TextInput source="time" />
            <TextInput source="duration" />
            <TextInput source="price" />
            <TextInput source="description" multiline fullWidth />
            <CloudinaryImageInput source="image" label="Event Image" />
            <TextInput source="category" />
            <NumberInput source="maxParticipants" />
            <NumberInput source="currentParticipants" />
            <TextInput source="location" />
        </SimpleForm>
    </Edit>
);

