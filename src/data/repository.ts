import { sourceConfiguration } from '../../scripts/docs-import/source.mjs';

export const productRepository = sourceConfiguration(process.env).repository;

export const productRepositoryUrl = `https://github.com/${productRepository}`;
