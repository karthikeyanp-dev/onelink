import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Link } from '../../links/entities/link.entity';
import { Share } from '../../sharing/entities/share.entity';
import { PublicLink } from '../../sharing/entities/public-link.entity';

export enum CollectionPrivacy {
  PRIVATE = 'private',
  SHARED = 'shared',
  PUBLIC = 'public',
}

@Entity('collections')
export class Collection {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id' })
  userId: string;

  @Column({ length: 255 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ name: 'cover_image', length: 255, nullable: true })
  coverImage: string;

  @Column({
    type: 'enum',
    enum: CollectionPrivacy,
    default: CollectionPrivacy.PRIVATE,
  })
  privacy: CollectionPrivacy;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  // Relations
  @ManyToOne(() => User, (user) => user.collections, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => Link, (link) => link.collection, {
    cascade: true,
  })
  links: Link[];

  @OneToMany(() => Share, (share) => share.collection, {
    cascade: true,
  })
  shares: Share[];

  @OneToMany(() => PublicLink, (publicLink) => publicLink.collection, {
    cascade: true,
  })
  publicLinks: PublicLink[];

  constructor(partial: Partial<Collection>) {
    Object.assign(this, partial);
  }
}