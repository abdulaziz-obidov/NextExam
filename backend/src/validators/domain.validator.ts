import { z } from 'zod';

const nonEmptyString = z.string().trim().min(1);
const shortString = nonEmptyString.max(255);
const slugString = nonEmptyString.max(120).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers, and hyphens');
const optionalDescription = z.string().trim().max(1000).optional();
const optionalRelationId = z.string().trim().min(1).optional();

function requireAtLeastOneField<T extends z.ZodRawShape>(schema: z.ZodObject<T>) {
  return schema.refine((value) => Object.values(value).some((field) => field !== undefined), {
    message: 'At least one field is required',
  });
}

export const idParamSchema = z.object({
  id: nonEmptyString,
});

export const subjectIdParamSchema = z.object({
  subjectId: nonEmptyString,
});

export const createSubjectSchema = z.object({
  name: shortString,
  slug: slugString,
  description: optionalDescription,
});

export const updateSubjectSchema = requireAtLeastOneField(
  z.object({
    name: shortString.optional(),
    slug: slugString.optional(),
    description: optionalDescription,
    isActive: z.boolean().optional(),
  }),
);

export const createLevelSchema = z.object({
  name: shortString,
  code: shortString,
});

export const updateLevelSchema = requireAtLeastOneField(
  z.object({
    name: shortString.optional(),
    code: shortString.optional(),
  }),
);

export const createCategorySchema = z.object({
  name: shortString,
  slug: slugString,
  levelId: optionalRelationId,
});

export const updateCategorySchema = requireAtLeastOneField(
  z.object({
    name: shortString.optional(),
    slug: slugString.optional(),
    levelId: z.string().trim().min(1).nullable().optional(),
  }),
);

export const createTestSchema = z.object({
  title: shortString,
  description: optionalDescription,
  levelId: optionalRelationId,
  categoryId: optionalRelationId,
});

export const updateTestSchema = requireAtLeastOneField(
  z.object({
    title: shortString.optional(),
    description: optionalDescription,
  }),
);
