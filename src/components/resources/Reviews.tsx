import { List, Datagrid, TextField, NumberField, DateField, BooleanField, Edit, SimpleForm, TextInput, NumberInput, DateInput, BooleanInput, Create } from 'react-admin';
import CloudinaryImageInput from '../CloudinaryImageInput';

export const ReviewList = () => (
    <List>
        <Datagrid rowClick="edit">
            <TextField source="name" />
            <NumberField source="rating" />
            <TextField source="text" />
            <DateField source="date" />
            <BooleanField source="isReviewOfTheWeek" label="Review of the Week" />
        </Datagrid>
    </List>
);

export const ReviewEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="name" fullWidth />
            <NumberInput source="rating" min={1} max={5} />
            <TextInput source="text" multiline fullWidth />
            <DateInput source="date" />
            <BooleanInput source="isReviewOfTheWeek" label="Set as Review of the Week" />
            <CloudinaryImageInput source="avatar" label="Reviewer Avatar" />
        </SimpleForm>
    </Edit>
);

export const ReviewCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="name" fullWidth />
            <NumberInput source="rating" min={1} max={5} />
            <TextInput source="text" multiline fullWidth />
            <DateInput source="date" defaultValue={new Date()} />
            <BooleanInput source="isReviewOfTheWeek" label="Set as Review of the Week" />
            <CloudinaryImageInput source="avatar" label="Reviewer Avatar" />
        </SimpleForm>
    </Create>
);
