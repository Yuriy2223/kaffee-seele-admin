import { List, Datagrid, TextField, NumberField, Edit, SimpleForm, TextInput, NumberInput, Create, ArrayInput, SimpleFormIterator } from 'react-admin';

export const CoffeeOriginList = () => (
    <List>
        <Datagrid rowClick="edit">
            <NumberField source="id" />
            <TextField source="country" />
            <TextField source="region" />
        </Datagrid>
    </List>
);

export const CoffeeOriginEdit = () => (
    <Edit>
        <SimpleForm>
            <NumberInput source="id" />
            <TextInput source="country" fullWidth />
            <TextInput source="region" fullWidth />
            <TextInput source="description" multiline fullWidth />
            <ArrayInput source="characteristics">
                <SimpleFormIterator>
                    <TextInput source="." label="Characteristic" />
                </SimpleFormIterator>
            </ArrayInput>
            <TextInput source="altitude" />
            <TextInput source="harvest" />
            <TextInput source="processing" />
            <ArrayInput source="varieties">
                <SimpleFormIterator>
                    <TextInput source="." label="Variety" />
                </SimpleFormIterator>
            </ArrayInput>
            <ArrayInput source="ourBlends">
                <SimpleFormIterator>
                    <TextInput source="." label="Blend" />
                </SimpleFormIterator>
            </ArrayInput>
            <NumberInput source="coordinates.x" label="Coord X" />
            <NumberInput source="coordinates.y" label="Coord Y" />
            <TextInput source="icon" />
        </SimpleForm>
    </Edit>
);

export const CoffeeOriginCreate = () => (
    <Create>
        <SimpleForm>
            <NumberInput source="id" />
            <TextInput source="country" fullWidth />
            <TextInput source="region" fullWidth />
            <TextInput source="description" multiline fullWidth />
            <ArrayInput source="characteristics">
                <SimpleFormIterator>
                    <TextInput source="." label="Characteristic" />
                </SimpleFormIterator>
            </ArrayInput>
            <TextInput source="altitude" />
            <TextInput source="harvest" />
            <TextInput source="processing" />
            <ArrayInput source="varieties">
                <SimpleFormIterator>
                    <TextInput source="." label="Variety" />
                </SimpleFormIterator>
            </ArrayInput>
            <ArrayInput source="ourBlends">
                <SimpleFormIterator>
                    <TextInput source="." label="Blend" />
                </SimpleFormIterator>
            </ArrayInput>

            <NumberInput source="coordinates.x" label="Coord X" />
            <NumberInput source="coordinates.y" label="Coord Y" />
            <TextInput source="icon" />
        </SimpleForm>
    </Create>
);
