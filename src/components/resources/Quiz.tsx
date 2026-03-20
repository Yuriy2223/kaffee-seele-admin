import { List, Datagrid, TextField, NumberField, Create, Edit, SimpleForm, TextInput, NumberInput, ArrayInput, SimpleFormIterator } from 'react-admin';

export const QuizList = () => (
    <List>
        <Datagrid rowClick="edit">
            <NumberField source="id" />
            <TextField source="question" />
        </Datagrid>
    </List>
);

export const QuizCreate = () => (
    <Create>
        <SimpleForm>
            <NumberInput source="id" />
            <TextInput source="question" fullWidth />
            <ArrayInput source="options">
                <SimpleFormIterator>
                    <TextInput source="id" label="Option ID" />
                    <TextInput source="text" label="Text" />
                    <TextInput source="icon" label="Icon" />
                    <TextInput source="weight" label="Weight (JSON)" multiline />
                </SimpleFormIterator>
            </ArrayInput>
        </SimpleForm>
    </Create>
);

export const QuizEdit = () => (
    <Edit>
        <SimpleForm>
            <NumberInput source="id" />
            <TextInput source="question" fullWidth />
            <ArrayInput source="options">
                <SimpleFormIterator>
                    <TextInput source="id" label="Option ID" />
                    <TextInput source="text" label="Text" />
                    <TextInput source="icon" label="Icon" />
                    <TextInput source="weight" label="Weight (JSON)" multiline />
                </SimpleFormIterator>
            </ArrayInput>
        </SimpleForm>
    </Edit>
);
