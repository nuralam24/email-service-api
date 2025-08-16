import {HydratedDocument, Model, QueryWithHelpers, Schema, SchemaDefinition, SchemaDefinitionType,} from 'mongoose';
import {ICommon} from './interface';

interface IQueryHelpers<T> {
    notDeleted(): QueryWithHelpers<HydratedDocument<T>, HydratedDocument<T>, IQueryHelpers<T>>;

    onlyDeleted(): QueryWithHelpers<HydratedDocument<T>, HydratedDocument<T>, IQueryHelpers<T>>;

    withDeleted(): QueryWithHelpers<HydratedDocument<T>, HydratedDocument<T>, IQueryHelpers<T>>;
}

interface IModel<IDoc, TQueryHelpers = IQueryHelpers<IDoc>, TInstanceMethods = {}> extends Model<IDoc, TQueryHelpers, TInstanceMethods> {
}

class MongooseSchema<IDoc, IInstanceMethods = {}, QueryHelpers = {}> extends Schema<IDoc, IModel<IDoc, QueryHelpers, IInstanceMethods>, IInstanceMethods, IQueryHelpers<IDoc> & QueryHelpers> {
    constructor(schema: SchemaDefinition<SchemaDefinitionType<IDoc & ICommon>>, options?: any) {
        schema.audit_trails = {
            created_at: Date,
            updated_at: Date,
            deleted_at: Date,
            created_by: String,
            updated_by: String,
            deleted_by: String,
            created_detail: String,
            updated_detail: String,
            deleted_detail: String,
            admin_note: String,
        };
        schema.is_deleted = {
            type: Boolean,
            default: false,
        };
        super(schema, options);
        this.bindSoftDeletingQueryHelpers();
    }

    bindSoftDeletingQueryHelpers() {
        this.query.notDeleted = function notDeleted(this: QueryWithHelpers<HydratedDocument<IDoc>, HydratedDocument<IDoc>, IQueryHelpers<IDoc>>) {
            return this.where({ is_deleted: false }) as QueryWithHelpers<HydratedDocument<IDoc>, HydratedDocument<IDoc>, IQueryHelpers<IDoc>>;
        };
    
        this.query.onlyDeleted = function onlyDeleted(this: QueryWithHelpers<HydratedDocument<IDoc>, HydratedDocument<IDoc>, IQueryHelpers<IDoc>>) {
            return this.where({ is_deleted: true }) as QueryWithHelpers<HydratedDocument<IDoc>, HydratedDocument<IDoc>, IQueryHelpers<IDoc>>;
        };
    
        this.query.withDeleted = function withDeleted(this: QueryWithHelpers<HydratedDocument<IDoc>, HydratedDocument<IDoc>, IQueryHelpers<IDoc>>) {
            return this.where({ is_deleted: { $exists: true } }) as QueryWithHelpers<HydratedDocument<IDoc>, HydratedDocument<IDoc>, IQueryHelpers<IDoc>>;
        };
    }
}

export {MongooseSchema, IQueryHelpers, IModel};
