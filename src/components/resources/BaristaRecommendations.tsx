import { List, Datagrid, TextField, NumberField, Create, Edit, SimpleForm, TextInput, NumberInput } from 'react-admin';
import CloudinaryImageInput from '../CloudinaryImageInput';

export const BaristaRecommendList = () => (
    <List>
        <Datagrid rowClick="edit">
            <TextField source="baristaName" />
            <TextField source="drinkName" />
            <NumberField source="drinkPrice" />
        </Datagrid>
    </List>
);

export const BaristaRecommendCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="baristaName" fullWidth />
            <TextInput source="baristaTitle" fullWidth />
            <CloudinaryImageInput source="baristaAvatar" label="Barista Avatar" />
            <TextInput source="drinkName" fullWidth />
            <TextInput source="drinkDescription" multiline fullWidth />
            <NumberInput source="drinkPrice" />
            <TextInput source="specialOffer" fullWidth />
        </SimpleForm>
    </Create>
);

export const BaristaRecommendEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="baristaName" fullWidth />
            <TextInput source="baristaTitle" fullWidth />
            <CloudinaryImageInput source="baristaAvatar" label="Barista Avatar" />
            <TextInput source="drinkName" fullWidth />
            <TextInput source="drinkDescription" multiline fullWidth />
            <NumberInput source="drinkPrice" />
            <TextInput source="specialOffer" fullWidth />
        </SimpleForm>
    </Edit>
);
