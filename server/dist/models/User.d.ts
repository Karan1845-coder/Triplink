import mongoose, { InferSchemaType } from 'mongoose';
declare const UserSchema: mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    email: string;
    interests: string[];
    photos: string[];
    verified: boolean;
    name?: string | null;
    passwordHash?: string | null;
    googleId?: string | null;
    gender?: string | null;
    bio?: string | null;
    destination?: string | null;
    travelStyle?: string | null;
    safetyOptions?: string | null;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    email: string;
    interests: string[];
    photos: string[];
    verified: boolean;
    name?: string | null;
    passwordHash?: string | null;
    googleId?: string | null;
    gender?: string | null;
    bio?: string | null;
    destination?: string | null;
    travelStyle?: string | null;
    safetyOptions?: string | null;
} & mongoose.DefaultTimestampProps>, {}, mongoose.ResolveSchemaOptions<{
    timestamps: true;
}>> & mongoose.FlatRecord<{
    email: string;
    interests: string[];
    photos: string[];
    verified: boolean;
    name?: string | null;
    passwordHash?: string | null;
    googleId?: string | null;
    gender?: string | null;
    bio?: string | null;
    destination?: string | null;
    travelStyle?: string | null;
    safetyOptions?: string | null;
} & mongoose.DefaultTimestampProps> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export type User = InferSchemaType<typeof UserSchema>;
export declare const UserModel: mongoose.Model<{
    email: string;
    interests: string[];
    photos: string[];
    verified: boolean;
    name?: string | null;
    passwordHash?: string | null;
    googleId?: string | null;
    gender?: string | null;
    bio?: string | null;
    destination?: string | null;
    travelStyle?: string | null;
    safetyOptions?: string | null;
} & mongoose.DefaultTimestampProps, {}, {}, {}, mongoose.Document<unknown, {}, {
    email: string;
    interests: string[];
    photos: string[];
    verified: boolean;
    name?: string | null;
    passwordHash?: string | null;
    googleId?: string | null;
    gender?: string | null;
    bio?: string | null;
    destination?: string | null;
    travelStyle?: string | null;
    safetyOptions?: string | null;
} & mongoose.DefaultTimestampProps, {}, {
    timestamps: true;
}> & {
    email: string;
    interests: string[];
    photos: string[];
    verified: boolean;
    name?: string | null;
    passwordHash?: string | null;
    googleId?: string | null;
    gender?: string | null;
    bio?: string | null;
    destination?: string | null;
    travelStyle?: string | null;
    safetyOptions?: string | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    email: string;
    interests: string[];
    photos: string[];
    verified: boolean;
    name?: string | null;
    passwordHash?: string | null;
    googleId?: string | null;
    gender?: string | null;
    bio?: string | null;
    destination?: string | null;
    travelStyle?: string | null;
    safetyOptions?: string | null;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    email: string;
    interests: string[];
    photos: string[];
    verified: boolean;
    name?: string | null;
    passwordHash?: string | null;
    googleId?: string | null;
    gender?: string | null;
    bio?: string | null;
    destination?: string | null;
    travelStyle?: string | null;
    safetyOptions?: string | null;
} & mongoose.DefaultTimestampProps>, {}, mongoose.ResolveSchemaOptions<{
    timestamps: true;
}>> & mongoose.FlatRecord<{
    email: string;
    interests: string[];
    photos: string[];
    verified: boolean;
    name?: string | null;
    passwordHash?: string | null;
    googleId?: string | null;
    gender?: string | null;
    bio?: string | null;
    destination?: string | null;
    travelStyle?: string | null;
    safetyOptions?: string | null;
} & mongoose.DefaultTimestampProps> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export {};
//# sourceMappingURL=User.d.ts.map