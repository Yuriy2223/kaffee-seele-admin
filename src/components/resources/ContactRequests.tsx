import { List, Datagrid, TextField, DateField, Edit, SimpleForm, TextInput, SelectInput, Create } from 'react-admin';

export const ContactRequestList = () => (
    <List>
        <Datagrid rowClick="edit">
            <TextField source="name" />
            <TextField source="email" />
            <TextField source="status" />
            <DateField source="createdAt" showTime />
        </Datagrid>
    </List>
);

export const ContactRequestEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="name" fullWidth />
            <TextInput source="email" fullWidth />
            <TextInput source="message" multiline fullWidth />
            <SelectInput source="status" choices={[
                { id: 'new', name: 'New' },
                { id: 'read', name: 'Read' },
                { id: 'replied', name: 'Replied' },
            ]} />
        </SimpleForm>
    </Edit>
);

export const ContactRequestCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="name" fullWidth />
            <TextInput source="email" fullWidth />
            <TextInput source="message" multiline fullWidth />
            <SelectInput source="status" defaultValue="new" choices={[
                { id: 'new', name: 'New' },
                { id: 'read', name: 'Read' },
                { id: 'replied', name: 'Replied' },
            ]} />
        </SimpleForm>
    </Create>
);
