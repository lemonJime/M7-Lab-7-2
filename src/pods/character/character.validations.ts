import { ValidationSchema, Validators } from '@lemoncode/fonk';
import { createFormikValidation } from '@lemoncode/fonk-formik';

/** Modifico el validationSchema para que cuadren los campos del formulario */
const validationSchema: ValidationSchema = {
  field: {
    name: [Validators.required],
    status: [Validators.required],
    species: [Validators.required],
    locationName: [Validators.required],
  },
}

export const formValidation = createFormikValidation(validationSchema);
