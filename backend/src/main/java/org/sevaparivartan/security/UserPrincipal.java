package org.sevaparivartan.security;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import org.sevaparivartan.model.User;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.stream.Collectors;

@Getter
@Builder
@AllArgsConstructor
public class UserPrincipal implements UserDetails {

    private final String id;
    private final String email;
    private final String mobile;
    private final String password;
    private final Collection<? extends GrantedAuthority> authorities;
    private final boolean isVerified;

    public static UserPrincipal create(User user) {
        Collection<GrantedAuthority> authorities = user.getRoles().stream()
                .map(role -> new SimpleGrantedAuthority(role.name()))
                .collect(Collectors.toList());

        return UserPrincipal.builder()
                .id(user.getId())
                .email(user.getEmail())
                .mobile(user.getMobile())
                .password(user.getPasswordHash())
                .authorities(authorities)
                .isVerified(user.isVerified())
                .build();
    }

    @Override
    public String getUsername() {
        return email != null ? email : mobile;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return isVerified;
    }
}
